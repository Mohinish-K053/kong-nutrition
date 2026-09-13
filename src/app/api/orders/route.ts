import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { razorpay } from "@/lib/razorpay";

interface CheckoutItem {
  productId: string;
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
    const body = (await request.json()) as CreateOrderRequest;

    if (
      !body.customer ||
      !body.items ||
      body.items.length === 0
    ) {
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
          error:
            "Please complete all required delivery details.",
        },
        { status: 400 }
      );
    }

    if (
      body.paymentMethod !== "cod" &&
      body.paymentMethod !== "online"
    ) {
      return NextResponse.json(
        { error: "Invalid payment method." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    /*
     * Re-fetch products from Supabase.
     * Never trust prices sent by the browser.
     */
    const productIds = body.items.map(
      (item) => item.productId
    );

    const uniqueProductIds = [...new Set(productIds)];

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
        .in("id", uniqueProductIds)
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
      products.length !== uniqueProductIds.length
    ) {
      return NextResponse.json(
        {
          error:
            "One or more products are no longer available.",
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

      const unitPrice =
        product.sale_price ?? product.mrp;

      if (unitPrice === null) {
        throw new Error(
          `Product ${product.name} does not have a valid price.`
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

      return {
        productId: product.id,
        productName: product.name,
        unitPrice: Number(unitPrice),
        quantity: item.quantity,
        lineTotal:
          Number(unitPrice) * item.quantity,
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
     * Save the delivery address.
     */
    const { data: address, error: addressError } =
      await supabase
        .from("addresses")
        .insert({
          full_name: body.customer.fullName.trim(),
          phone: body.customer.phone.trim(),
          line1: body.customer.line1.trim(),
          line2:
            body.customer.line2?.trim() || null,
          city: body.customer.city.trim(),
          state: body.customer.state.trim(),
          pincode: body.customer.pincode.trim(),
          user_id: null,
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
     * Create the KONG order in our database.
     */
    const { data: order, error: orderError } =
      await supabase
        .from("orders")
        .insert({
          order_number: orderNumber,
          user_id: null,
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
              ? "placed"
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
     * Save the order items.
     */
    const orderItems = verifiedItems.map((item) => ({
      order_id: order.id,
      variant_id: null,
      product_name: item.productName,
      variant_label: null,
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
     * For online payment, create the Razorpay order.
     *
     * Razorpay expects the amount in paise.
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
     * Save Razorpay's order ID against our KONG order.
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