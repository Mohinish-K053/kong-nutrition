import crypto from "crypto";
import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";

interface VerifyPaymentRequest {
  orderId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export async function POST(request: Request) {
  try {
    const body =
      (await request.json()) as VerifyPaymentRequest;

    if (
      !body.orderId ||
      !body.razorpayOrderId ||
      !body.razorpayPaymentId ||
      !body.razorpaySignature
    ) {
      return NextResponse.json(
        {
          error: "Incomplete payment verification data.",
        },
        { status: 400 }
      );
    }

    const keySecret =
      process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      console.error(
        "RAZORPAY_KEY_SECRET is missing."
      );

      return NextResponse.json(
        {
          error:
            "Payment verification is not configured.",
        },
        { status: 500 }
      );
    }

    const supabase = createAdminClient();

    /*
     * Fetch the KONG order first.
     */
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
        .eq("id", body.orderId)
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
     * Make sure this is an online payment order.
     */
    if (order.payment_method !== "online") {
      return NextResponse.json(
        {
          error:
            "This order is not an online payment order.",
        },
        { status: 400 }
      );
    }

    /*
     * If the order is already paid, return success.
     * This makes the endpoint safely repeatable.
     */
    if (order.payment_status === "paid") {
      return NextResponse.json({
        success: true,
        orderNumber: order.order_number,
        paymentStatus: "paid",
      });
    }

    /*
     * Make sure the Razorpay order belongs
     * to the KONG order being verified.
     */
    if (
      order.razorpay_order_id !==
      body.razorpayOrderId
    ) {
      return NextResponse.json(
        {
          error:
            "Razorpay order does not match the KONG order.",
        },
        { status: 400 }
      );
    }

    /*
     * Razorpay signature verification:
     *
     * HMAC-SHA256(
     *   razorpay_order_id + "|" + razorpay_payment_id,
     *   RAZORPAY_KEY_SECRET
     * )
     */
    const generatedSignature =
      crypto
        .createHmac("sha256", keySecret)
        .update(
          `${body.razorpayOrderId}|${body.razorpayPaymentId}`
        )
        .digest("hex");

    const signaturesMatch =
      crypto.timingSafeEqual(
        Buffer.from(generatedSignature),
        Buffer.from(body.razorpaySignature)
      );

    if (!signaturesMatch) {
      console.error(
        "Invalid Razorpay payment signature for order:",
        order.order_number
      );

      return NextResponse.json(
        {
          error:
            "Payment verification failed. Invalid signature.",
        },
        { status: 400 }
      );
    }

    /*
     * Signature is valid.
     * Mark the KONG order as paid.
     */
    const { data: updatedOrder, error: updateError } =
      await supabase
        .from("orders")
        .update({
          payment_status: "paid",
          razorpay_payment_id:
            body.razorpayPaymentId,
          order_status: "placed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)
        .select("order_number")
        .single();

    if (updateError || !updatedOrder) {
      console.error(
        "Failed to update paid order:",
        JSON.stringify(updateError, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Payment was verified, but the order could not be updated. Please contact support.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderNumber: updatedOrder.order_number,
      paymentStatus: "paid",
    });
  } catch (error) {
    console.error(
      "Razorpay verification error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to verify payment.",
      },
      { status: 500 }
    );
  }
}