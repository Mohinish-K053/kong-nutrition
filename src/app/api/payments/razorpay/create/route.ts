import { NextResponse } from "next/server";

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

    const supabase = createAdminClient();

    const { data: order, error: orderError } =
      await supabase
        .from("orders")
        .select(`
          id,
          order_number,
          total,
          payment_method,
          payment_status,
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

    if (order.payment_method !== "online") {
      return NextResponse.json(
        { error: "This order is not an online payment order." },
        { status: 400 }
      );
    }

    if (order.payment_status === "paid") {
      return NextResponse.json(
        { error: "This order has already been paid." },
        { status: 400 }
      );
    }

    /*
     * Reuse an existing Razorpay order if one was already created.
     */
    if (order.razorpay_order_id) {
      const existingRazorpayOrder =
        await razorpay.orders.fetch(
          order.razorpay_order_id
        );

      return NextResponse.json({
        success: true,
        orderNumber: order.order_number,
        razorpayOrderId: existingRazorpayOrder.id,
        amount: existingRazorpayOrder.amount,
        currency: existingRazorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
      });
    }

    /*
     * Razorpay expects the amount in paise.
     */
    const amount = Math.round(Number(order.total) * 100);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid order amount." },
        { status: 400 }
      );
    }

    const razorpayOrder = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: order.order_number,
      notes: {
        kongOrderId: order.id,
        orderNumber: order.order_number,
      },
    });

    const { error: updateError } =
      await supabase
        .from("orders")
        .update({
          razorpay_order_id: razorpayOrder.id,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id);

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