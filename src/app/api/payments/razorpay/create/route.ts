import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { razorpay } from "@/lib/razorpay";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("order");

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required." },
        { status: 400 }
      );
    }

    const authClient = await createClient();

    const {
      data: { user },
    } = await authClient.auth.getUser();

    const supabase = createAdminClient();

    const { data: order, error: orderError } =
      await supabase
        .from("orders")
        .select(`
          id,
          order_number,
          user_id,
          total,
          payment_method,
          payment_status,
          order_status,
          razorpay_order_id
        `)
        .eq("id", orderId)
        .single();

    if (orderError || !order) {
      console.error(
        "Failed to find order:",
        JSON.stringify(orderError, null, 2)
      );

      return NextResponse.json(
        { error: "Order could not be found." },
        { status: 404 }
      );
    }

    /*
     * Authenticated orders must belong to the authenticated customer.
     *
     * Guest orders have user_id = null and remain supported.
     */
    if (order.user_id && order.user_id !== user?.id) {
      return NextResponse.json(
        {
          error: "You are not authorized to access this order.",
        },
        { status: 403 }
      );
    }

    if (order.payment_method !== "online") {
      return NextResponse.json(
        {
          error:
            "This order is not an online payment order.",
        },
        { status: 400 }
      );
    }

    if (order.payment_status === "paid") {
      return NextResponse.json(
        {
          error: "This order has already been paid.",
        },
        { status: 400 }
      );
    }

    if (order.order_status !== "pending_payment") {
      return NextResponse.json(
        {
          error:
            "This order is not available for online payment.",
        },
        { status: 400 }
      );
    }

    const amount = Math.round(Number(order.total) * 100);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid order amount." },
        { status: 400 }
      );
    }

    /*
     * Reuse an existing Razorpay order when possible.
     *
     * This prevents repeated checkout attempts from creating
     * multiple Razorpay orders for the same KONG order.
     */
    if (order.razorpay_order_id) {
      try {
        const existingRazorpayOrder =
          await razorpay.orders.fetch(
            order.razorpay_order_id
          );

        /*
         * Verify that the existing Razorpay order still represents
         * the same amount and currency expected by KONG.
         */
        if (
          Number(existingRazorpayOrder.amount) !== amount ||
          existingRazorpayOrder.currency !== "INR"
        ) {
          console.error(
            "Existing Razorpay order does not match KONG order:",
            JSON.stringify({
              orderNumber: order.order_number,
              expectedAmount: amount,
              razorpayAmount:
                existingRazorpayOrder.amount,
              razorpayCurrency:
                existingRazorpayOrder.currency,
            })
          );

          return NextResponse.json(
            {
              error:
                "Existing payment details do not match this order.",
            },
            { status: 409 }
          );
        }

        return NextResponse.json({
          success: true,
          orderId: order.id,
          orderNumber: order.order_number,
          razorpayOrderId: existingRazorpayOrder.id,
          amount: existingRazorpayOrder.amount,
          currency: existingRazorpayOrder.currency,
          keyId: process.env.RAZORPAY_KEY_ID,
        });
      } catch (error) {
        /*
         * If the stored Razorpay order can no longer be fetched,
         * create a fresh one below.
         */
        console.error(
          "Failed to fetch existing Razorpay order:",
          error
        );
      }
    }

    /*
     * Create a new Razorpay order.
     */
    const razorpayOrder = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: order.order_number,
      notes: {
        kongOrderId: order.id,
        orderNumber: order.order_number,
      },
    });

    /*
     * Save the Razorpay order ID only against the exact KONG order.
     */
    const { error: updateError } =
      await supabase
        .from("orders")
        .update({
          razorpay_order_id: razorpayOrder.id,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)
        .eq("payment_status", "pending")
        .eq("order_status", "pending_payment");

    if (updateError) {
      console.error(
        "Failed to save Razorpay order ID:",
        JSON.stringify(updateError, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Unable to prepare payment. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.order_number,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error(
      "Razorpay create payment error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to prepare payment.",
      },
      { status: 500 }
    );
  }
}