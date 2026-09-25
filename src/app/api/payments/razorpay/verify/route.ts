import crypto from "crypto";
import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { razorpay } from "@/lib/razorpay";

interface VerifyPaymentRequest {
  orderId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export async function POST(request: Request) {
  try {
    const body =
      (await request.json()) as Partial<VerifyPaymentRequest>;

    if (
      typeof body.orderId !== "string" ||
      typeof body.razorpayOrderId !== "string" ||
      typeof body.razorpayPaymentId !== "string" ||
      typeof body.razorpaySignature !== "string"
    ) {
      return NextResponse.json(
        {
          error: "Incomplete payment verification data.",
        },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      console.error("RAZORPAY_KEY_SECRET is missing.");

      return NextResponse.json(
        {
          error: "Payment verification is not configured.",
        },
        { status: 500 }
      );
    }

    const authClient = await createClient();

    const {
      data: { user },
    } = await authClient.auth.getUser();

    const supabase = createAdminClient();

    /*
     * Fetch the KONG order.
     *
     * Admin client is required here because guest checkout is supported.
     * Authenticated customers are still checked against user_id below.
     */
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
     * Authenticated orders must belong to the authenticated customer.
     *
     * Guest orders have user_id = null and remain supported.
     */
    if (order.user_id && order.user_id !== user?.id) {
      return NextResponse.json(
        {
          error: "You are not authorized to verify this order.",
        },
        { status: 403 }
      );
    }

    if (order.payment_method !== "online") {
      return NextResponse.json(
        {
          error: "This order is not an online payment order.",
        },
        { status: 400 }
      );
    }

    /*
     * If the order is already paid, make verification safely repeatable.
     */
    if (order.payment_status === "paid") {
      return NextResponse.json({
        success: true,
        orderNumber: order.order_number,
        paymentStatus: "paid",
      });
    }

    /*
     * The Razorpay order ID must match the KONG order.
     */
    if (order.razorpay_order_id !== body.razorpayOrderId) {
      return NextResponse.json(
        {
          error:
            "Razorpay order does not match the KONG order.",
        },
        { status: 400 }
      );
    }

    /*
     * Verify the checkout signature.
     *
     * HMAC-SHA256(
     *   razorpay_order_id + "|" + razorpay_payment_id,
     *   RAZORPAY_KEY_SECRET
     * )
     */
    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(
        `${body.razorpayOrderId}|${body.razorpayPaymentId}`
      )
      .digest("hex");

    const providedSignature = body.razorpaySignature;

    if (generatedSignature.length !== providedSignature.length) {
      return NextResponse.json(
        {
          error:
            "Payment verification failed. Invalid signature.",
        },
        { status: 400 }
      );
    }

    const signaturesMatch = crypto.timingSafeEqual(
      Buffer.from(generatedSignature, "utf8"),
      Buffer.from(providedSignature, "utf8")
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
     * Independently fetch the payment from Razorpay.
     *
     * This prevents us from marking the order paid based only
     * on values supplied by the browser.
     */
    const payment = await razorpay.payments.fetch(
      body.razorpayPaymentId
    );

    const expectedAmount = Math.round(
      Number(order.total) * 100
    );

    if (
      !Number.isFinite(expectedAmount) ||
      expectedAmount <= 0
    ) {
      console.error(
        "Invalid KONG order amount:",
        order.order_number
      );

      return NextResponse.json(
        {
          error:
            "The order has an invalid payment amount.",
        },
        { status: 500 }
      );
    }

    if (payment.order_id !== body.razorpayOrderId) {
      console.error(
        "Razorpay payment/order mismatch:",
        order.order_number
      );

      return NextResponse.json(
        {
          error:
            "Payment does not belong to this Razorpay order.",
        },
        { status: 400 }
      );
    }

    if (Number(payment.amount) !== expectedAmount) {
      console.error(
        "Razorpay amount mismatch:",
        JSON.stringify({
          orderNumber: order.order_number,
          expectedAmount,
          actualAmount: payment.amount,
        })
      );

      return NextResponse.json(
        {
          error:
            "Payment amount does not match the order total.",
        },
        { status: 400 }
      );
    }

    if (payment.currency !== "INR") {
      return NextResponse.json(
        {
          error: "Payment currency is not supported.",
        },
        { status: 400 }
      );
    }

    if (payment.status !== "captured") {
      return NextResponse.json(
        {
          error:
            "Payment has not been captured yet. Please wait or try again.",
        },
        { status: 400 }
      );
    }

    /*
     * Payment verification succeeded.
     *
     * Store the Razorpay payment ID first, then let the trusted
     * database function atomically finalize inventory and order state.
     */
    const { error: paymentIdError } =
      await supabase
        .from("orders")
        .update({
          razorpay_payment_id: body.razorpayPaymentId,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)
        .eq("payment_status", "pending");

    if (paymentIdError) {
      console.error(
        "Failed to save Razorpay payment ID:",
        JSON.stringify(paymentIdError, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Payment was verified, but the order could not be updated. Please contact support.",
        },
        { status: 500 }
      );
    }

    /*
     * Finalize inventory and mark the order paid.
     *
     * The database function performs the stock validation and
     * deduction using row locks and is safe to call repeatedly.
     */
    const {
      data: inventoryResult,
      error: inventoryError,
    } = await supabase.rpc(
      "finalize_order_inventory",
      {
        p_order_id: order.id,
      }
    );

    if (inventoryError) {
      console.error(
        "Failed to finalize online order inventory:",
        JSON.stringify(inventoryError, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Payment was received, but inventory could not be finalized. Please contact support.",
        },
        { status: 500 }
      );
    }

    if (!inventoryResult?.success) {
      console.error(
        "Inventory finalization returned an unsuccessful result:",
        JSON.stringify(inventoryResult, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Payment was verified, but the order could not be finalized. Please contact support.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderNumber: order.order_number,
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