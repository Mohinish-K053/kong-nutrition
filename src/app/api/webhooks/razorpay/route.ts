import crypto from "crypto";

import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";

interface RazorpayWebhookEvent {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        id?: string;
        order_id?: string;
        amount?: number;
        currency?: string;
        status?: string;
      };
    };
  };
}

export async function POST(request: Request) {
  try {
    const webhookSecret =
      process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error(
        "RAZORPAY_WEBHOOK_SECRET is missing."
      );

      return NextResponse.json(
        { error: "Webhook is not configured." },
        { status: 500 }
      );
    }

    const signature = request.headers.get(
      "x-razorpay-signature"
    );

    if (!signature) {
      return NextResponse.json(
        { error: "Missing webhook signature." },
        { status: 400 }
      );
    }

    /*
     * Razorpay webhook signatures must be calculated
     * against the exact raw request body.
     */
    const rawBody = await request.text();

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    if (
      expectedSignature.length !== signature.length
    ) {
      console.error(
        "Invalid Razorpay webhook signature."
      );

      return NextResponse.json(
        { error: "Invalid webhook signature." },
        { status: 400 }
      );
    }

    const signaturesMatch = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "utf8"),
      Buffer.from(signature, "utf8")
    );

    if (!signaturesMatch) {
      console.error(
        "Invalid Razorpay webhook signature."
      );

      return NextResponse.json(
        { error: "Invalid webhook signature." },
        { status: 400 }
      );
    }

    let event: RazorpayWebhookEvent;

    try {
      event = JSON.parse(rawBody) as RazorpayWebhookEvent;
    } catch {
      return NextResponse.json(
        { error: "Invalid webhook payload." },
        { status: 400 }
      );
    }

    const eventName = event.event;

    /*
     * We currently use payment.captured as the
     * authoritative webhook event for successful
     * online payments.
     */
    if (eventName !== "payment.captured") {
      return NextResponse.json({
        received: true,
      });
    }

    const payment =
      event.payload?.payment?.entity;

    const razorpayOrderId = payment?.order_id;
    const razorpayPaymentId = payment?.id;
    const paymentAmount = payment?.amount;
    const paymentCurrency = payment?.currency;
    const paymentStatus = payment?.status;

    if (
      !razorpayOrderId ||
      !razorpayPaymentId
    ) {
      console.error(
        "payment.captured webhook is missing payment/order IDs."
      );

      /*
       * The webhook itself is valid, so acknowledge it.
       * There is no KONG order we can safely update.
       */
      return NextResponse.json({
        received: true,
      });
    }

    if (
      paymentStatus &&
      paymentStatus !== "captured"
    ) {
      console.error(
        "Ignoring payment.captured webhook with unexpected payment status:",
        paymentStatus
      );

      return NextResponse.json({
        received: true,
      });
    }

    const supabase = createAdminClient();

    /*
     * Find the KONG order using the Razorpay order ID.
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
        .eq(
          "razorpay_order_id",
          razorpayOrderId
        )
        .maybeSingle();

    if (orderError) {
      console.error(
        "Failed to find order for webhook:",
        JSON.stringify(orderError, null, 2)
      );

      return NextResponse.json(
        { error: "Unable to process webhook." },
        { status: 500 }
      );
    }

    /*
     * Unknown Razorpay orders are safely acknowledged.
     */
    if (!order) {
      console.warn(
        "Received valid Razorpay webhook for unknown order:",
        razorpayOrderId
      );

      return NextResponse.json({
        received: true,
      });
    }

    /*
     * Only online orders may be finalized from
     * a Razorpay payment event.
     */
    if (order.payment_method !== "online") {
      console.error(
        "Razorpay payment received for non-online KONG order:",
        order.order_number
      );

      return NextResponse.json(
        {
          error:
            "Payment does not match an online order.",
        },
        { status: 400 }
      );
    }

    /*
     * Verify the webhook payment amount against
     * the KONG order total.
     */
    const expectedAmount = Math.round(
      Number(order.total) * 100
    );

    if (
      !Number.isFinite(expectedAmount) ||
      expectedAmount <= 0
    ) {
      console.error(
        "KONG order has invalid total:",
        order.order_number
      );

      return NextResponse.json(
        { error: "Order has an invalid amount." },
        { status: 500 }
      );
    }

    if (
      typeof paymentAmount !== "number" ||
      paymentAmount !== expectedAmount
    ) {
      console.error(
        "Razorpay webhook amount mismatch:",
        JSON.stringify({
          orderNumber: order.order_number,
          expectedAmount,
          paymentAmount,
        })
      );

      return NextResponse.json(
        {
          error:
            "Payment amount does not match order.",
        },
        { status: 400 }
      );
    }

    if (
      paymentCurrency &&
      paymentCurrency !== "INR"
    ) {
      console.error(
        "Unexpected Razorpay payment currency:",
        paymentCurrency
      );

      return NextResponse.json(
        {
          error:
            "Payment currency does not match order.",
        },
        { status: 400 }
      );
    }

    /*
     * If the order is already paid, the webhook is
     * safely idempotent.
     *
     * This also covers a webhook arriving after the
     * browser verification endpoint already finalized
     * the order.
     */
    if (order.payment_status === "paid") {
      return NextResponse.json({
        received: true,
      });
    }

    /*
     * Save the Razorpay payment ID first.
     *
     * The trusted database function below owns the
     * actual payment-state transition, stock validation,
     * stock deduction, and order placement.
     */
    const { error: paymentIdError } =
      await supabase
        .from("orders")
        .update({
          razorpay_payment_id:
            razorpayPaymentId,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)
        .eq("payment_status", "pending");

    if (paymentIdError) {
      console.error(
        "Failed to save Razorpay payment ID from webhook:",
        JSON.stringify(paymentIdError, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Unable to update payment.",
        },
        { status: 500 }
      );
    }

    /*
     * Finalize inventory and order state through
     * the trusted database function.
     *
     * The function:
     * - locks the order
     * - locks inventory rows
     * - validates stock
     * - deducts stock
     * - marks payment as paid
     * - marks the order as placed
     * - remains idempotent
     *
     * The browser verification endpoint uses the
     * same function, so both paths share one source
     * of truth.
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
        "Failed to finalize order from Razorpay webhook:",
        JSON.stringify(inventoryError, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Payment was received, but the order could not be finalized.",
        },
        { status: 500 }
      );
    }

    if (!inventoryResult?.success) {
      console.error(
        "Webhook inventory finalization was unsuccessful:",
        JSON.stringify(inventoryResult, null, 2)
      );

      return NextResponse.json(
        {
          error:
            "Payment was received, but the order could not be finalized.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      received: true,
    });
  } catch (error) {
    console.error(
      "Razorpay webhook error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to process webhook.",
      },
      { status: 500 }
    );
  }
}