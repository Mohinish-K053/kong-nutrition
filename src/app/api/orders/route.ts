import { z } from "zod";
import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { razorpay } from "@/lib/razorpay";

const checkoutSchema = z.object({
    customer: z.object({
        fullName: z.string().trim().min(2).max(100),
        phone: z.string().trim().regex(/^[6-9]\d{9}$/),
        email: z.string().trim().email().max(200),
        line1: z.string().trim().min(3).max(200),
        line2: z.string().trim().max(200).optional(),
        city: z.string().trim().min(2).max(100),
        state: z.string().trim().min(2).max(100),
        pincode: z.string().trim().regex(/^\d{6}$/),
    }),
    paymentMethod: z.enum(["cod", "online"]),
    items: z
        .array(
            z.object({
                productId: z.string().uuid(),
                variantId: z.string().uuid().optional(),
                name: z.string().max(300),
                slug: z.string().max(300),
                price: z.number().finite(),
                quantity: z.number().int().min(1).max(99),
            })
        )
        .min(1)
        .max(50),
});

interface CheckoutItem {
    productId: string;
    variantId?: string;
    name: string;
    slug: string;
    price: number;
    quantity: number;
}

interface CheckoutCustomer {
    fullName: string;
    phone: string;
    email: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
}

interface CreateOrderRequest {
    customer: CheckoutCustomer;
    paymentMethod: "cod" | "online";
    items: CheckoutItem[];
}

function generateOrderNumber() {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(100 + Math.random() * 900);

    return `KONG-${timestamp}-${random}`;
}

export async function POST(request: Request) {
    try {
        /*
         * Get the current authenticated customer.
         *
         * This is optional because guest checkout is still supported.
         */
        const authClient = await createClient();

        const {
            data: { user },
        } = await authClient.auth.getUser();

        /*
         * Admin client is used for trusted order/catalog operations.
         */
        const supabase = createAdminClient();

        const rawBody = await request.json();

        const parsedBody = checkoutSchema.safeParse(rawBody);

        if (!parsedBody.success) {
            return NextResponse.json(
                {
                    error: "Please check your checkout details and try again.",
                },
                { status: 400 }
            );
        }

        const body = parsedBody.data;

        const cartLineKeys = body.items.map(
            (item) => `${item.productId}:${item.variantId ?? "default"}`
        );

        if (new Set(cartLineKeys).size !== cartLineKeys.length) {
            return NextResponse.json(
                {
                    error:
                        "Your cart contains a duplicate product variant. Please review your cart and try again.",
                },
                { status: 400 }
            );
        }

        if (!body.customer || !body.items || body.items.length === 0) {
            return NextResponse.json(
                { error: "Invalid checkout data." },
                { status: 400 }
            );
        }

        if (
            !body.customer.fullName ||
            !body.customer.phone ||
            !body.customer.email ||
            !body.customer.line1 ||
            !body.customer.city ||
            !body.customer.state ||
            !body.customer.pincode
        ) {
            return NextResponse.json(
                {
                    error: "Please complete all required delivery details.",
                },
                { status: 400 }
            );
        }

        /*
         * Verify every cart item against the database.
         *
         * Browser prices are never trusted.
         * Actual prices are read from the database.
         */
        const productIds = [
            ...new Set(body.items.map((item) => item.productId)),
        ];

        const variantIds = [
            ...new Set(
                body.items
                    .map((item) => item.variantId)
                    .filter(
                        (variantId): variantId is string =>
                            Boolean(variantId)
                    )
            ),
        ];

        const { data: products, error: productsError } =
            await supabase
                .from("products")
                .select(`
                    id,
                    name,
                    mrp,
                    sale_price,
                    is_published
                `)
                .in("id", productIds)
                .eq("is_published", true);

        if (productsError) {
            console.error(
                "Failed to verify products:",
                JSON.stringify(productsError, null, 2)
            );

            return NextResponse.json(
                { error: "Unable to verify products." },
                { status: 500 }
            );
        }

        if (
            !products ||
            products.length !== productIds.length
        ) {
            return NextResponse.json(
                {
                    error:
                        "One or more products are no longer available.",
                },
                { status: 400 }
            );
        }

        const { data: variants, error: variantsError } =
            variantIds.length > 0
                ? await supabase
                    .from("product_variants")
                    .select(`
                        id,
                        product_id,
                        sku,
                        flavour,
                        size_weight,
                        servings,
                        mrp,
                        sale_price,
                        stock_qty
                    `)
                    .in("id", variantIds)
                : { data: [], error: null };

        if (variantsError) {
            console.error(
                "Failed to verify variants:",
                JSON.stringify(variantsError, null, 2)
            );

            return NextResponse.json(
                { error: "Unable to verify product variants." },
                { status: 500 }
            );
        }

        if (
            variantIds.length > 0 &&
            (!variants || variants.length !== variantIds.length)
        ) {
            return NextResponse.json(
                {
                    error:
                        "One or more selected variants are no longer available.",
                },
                { status: 400 }
            );
        }

        const verifiedItems = body.items.map((item) => {
            const product = products.find(
                (currentProduct) =>
                    currentProduct.id === item.productId
            );

            if (!product) {
                throw new Error(
                    `Product ${item.productId} could not be verified.`
                );
            }

            if (
                !Number.isInteger(item.quantity) ||
                item.quantity < 1 ||
                item.quantity > 99
            ) {
                throw new Error(
                    `Invalid quantity for ${product.name}.`
                );
            }

            let unitPrice: number;
            let variantId: string | null = null;
            let variantLabel: string | null = null;

            if (item.variantId) {
                const variant = variants?.find(
                    (currentVariant) =>
                        currentVariant.id === item.variantId
                );

                if (!variant) {
                    throw new Error(
                        `Variant ${item.variantId} could not be verified.`
                    );
                }

                if (variant.product_id !== product.id) {
                    throw new Error(
                        `Selected variant does not belong to ${product.name}.`
                    );
                }
                if (
                    typeof variant.stock_qty !== "number" ||
                    variant.stock_qty <= 0
                ) {
                    throw new Error(
                        `${product.name} is currently unavailable because stock is zero or unconfirmed.`
                    );
                }

                if (item.quantity > variant.stock_qty) {
                    throw new Error(
                        `Only ${variant.stock_qty} unit(s) of ${product.name} are currently available.`
                    );
                }

                unitPrice = Number(
                    variant.sale_price ?? variant.mrp
                );

                if (!Number.isFinite(unitPrice)) {
                    throw new Error(
                        `Variant ${variant.sku} does not have a valid price.`
                    );
                }

                variantId = variant.id;

                variantLabel = [
                    variant.flavour,
                    variant.size_weight,
                ]
                    .filter(Boolean)
                    .join(" — ");
            } else {
                throw new Error(
                    `${product.name} cannot be ordered because it has no verified inventory variant.`
                );
            }

            return {
                productId: product.id,
                productName: product.name,
                variantId,
                variantLabel,
                unitPrice,
                quantity: item.quantity,
                lineTotal: unitPrice * item.quantity,
            };
        });

        const subtotal = verifiedItems.reduce(
            (total, item) => total + item.lineTotal,
            0
        );

        const shippingFee = subtotal >= 999 ? 0 : 99;
        const discount = 0;
        const total = subtotal + shippingFee - discount;

        const orderNumber = generateOrderNumber();

        /*
         * Save delivery address.
         *
         * Authenticated customers get their user ID.
         * Guests remain supported with user_id = null.
         */
        const { data: address, error: addressError } =
            await supabase
                .from("addresses")
                .insert({
                    full_name: body.customer.fullName.trim(),
                    phone: body.customer.phone.trim(),
                    line1: body.customer.line1.trim(),
                    line2: body.customer.line2?.trim() || null,
                    city: body.customer.city.trim(),
                    state: body.customer.state.trim(),
                    pincode: body.customer.pincode.trim(),
                    user_id: user?.id ?? null,
                    is_default: false,
                })
                .select("id")
                .single();

        if (addressError || !address) {
            console.error(
                "Failed to create address:",
                JSON.stringify(addressError, null, 2)
            );

            return NextResponse.json(
                { error: "Unable to save delivery address." },
                { status: 500 }
            );
        }

        /*
         * Create the KONG order.
         */
        const { data: order, error: orderError } =
            await supabase
                .from("orders")
                .insert({
                    order_number: orderNumber,
                    user_id: user?.id ?? null,
                    address_id: address.id,
                    subtotal,
                    discount,
                    shipping_fee: shippingFee,
                    total,
                    coupon_code: null,
                    payment_status: "pending",
                    payment_method: body.paymentMethod,
                    order_status:
                        body.paymentMethod === "cod"
                            ? "pending"
                            : "pending_payment",
                })
                .select("id, order_number")
                .single();

        if (orderError || !order) {
            console.error(
                "Failed to create order:",
                JSON.stringify(orderError, null, 2)
            );

            return NextResponse.json(
                { error: "Unable to create order." },
                { status: 500 }
            );
        }

        /*
         * Save verified order items.
         */
        const orderItems = verifiedItems.map((item) => ({
            order_id: order.id,
            variant_id: item.variantId,
            product_name: item.productName,
            variant_label: item.variantLabel,
            unit_price: item.unitPrice,
            quantity: item.quantity,
            line_total: item.lineTotal,
        }));

        const { error: itemsError } =
            await supabase
                .from("order_items")
                .insert(orderItems);

        if (itemsError) {
            console.error(
                "Failed to create order items:",
                JSON.stringify(itemsError, null, 2)
            );

            return NextResponse.json(
                {
                    error:
                        "Order could not be completed. Please try again.",
                },
                { status: 500 }
            );
        }

        /*
 * Finalize inventory for COD orders.
 *
 * Online orders remain pending until Razorpay payment
 * has been independently verified.
 */
        if (body.paymentMethod === "cod") {
            const { data: inventoryResult, error: inventoryError } =
                await supabase.rpc(
                    "finalize_order_inventory",
                    {
                        p_order_id: order.id,
                    }
                );

            if (inventoryError) {
                console.error(
                    "Failed to finalize COD inventory:",
                    JSON.stringify(inventoryError, null, 2)
                );

                await supabase
                    .from("orders")
                    .update({
                        order_status: "cancelled",
                        updated_at: new Date().toISOString(),
                    })
                    .eq("id", order.id)
                    .eq("order_status", "pending");

                return NextResponse.json(
                    {
                        error:
                            "One or more products are currently out of stock. Please review your cart and try again.",
                    },
                    { status: 409 }
                );
            }

            if (!inventoryResult?.success) {
                return NextResponse.json(
                    {
                        error:
                            "We could not confirm product availability. Please try again.",
                    },
                    { status: 409 }
                );
            }
        }

        /*
         * COD orders finish here.
         */
        if (body.paymentMethod === "cod") {
            return NextResponse.json({
                success: true,
                orderId: order.id,
                orderNumber: order.order_number,
                total,
                paymentMethod: "cod",
            });
        }

        /*
         * Create Razorpay order.
         *
         * Razorpay expects amount in paise.
         */
        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(total * 100),
            currency: "INR",
            receipt: order.order_number,
            notes: {
                kongOrderId: order.id,
                orderNumber: order.order_number,
                customerEmail: body.customer.email.trim(),
                customerPhone: body.customer.phone.trim(),
            },
        });

        /*
         * Save Razorpay order ID.
         */
        const { error: updateOrderError } =
            await supabase
                .from("orders")
                .update({
                    razorpay_order_id: razorpayOrder.id,
                    updated_at: new Date().toISOString(),
                })
                .eq("id", order.id);

        if (updateOrderError) {
            console.error(
                "Failed to save Razorpay order ID:",
                JSON.stringify(updateOrderError, null, 2)
            );

            return NextResponse.json(
                {
                    error:
                        "Payment setup could not be completed. Please try again.",
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            orderId: order.id,
            orderNumber: order.order_number,
            total,
            paymentMethod: "online",
            razorpayOrderId: razorpayOrder.id,
            razorpayKeyId: process.env.RAZORPAY_KEY_ID,
            razorpayAmount: razorpayOrder.amount,
            razorpayCurrency: razorpayOrder.currency,
        });
    } catch (error) {
        console.error("Order API error:", error);

        return NextResponse.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Unable to create order.",
            },
            { status: 500 }
        );
    }
}