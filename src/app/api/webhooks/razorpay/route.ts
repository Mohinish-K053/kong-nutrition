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
     * We currently use payment.captured as the authoritative
     * webhook event for successful online payments.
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

    if (paymentStatus && paymentStatus !== "captured") {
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
     * Only online orders may be marked paid from a
     * Razorpay payment event.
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
     * Verify the webhook payment amount against the KONG
     * order total before changing payment state.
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
        { error: "Payment amount does not match order." },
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
        { error: "Payment currency does not match order." },
        { status: 400 }
      );
    }

    /*
     * Idempotency:
     *
     * Razorpay may retry the same webhook.
     * If KONG already marked the order paid, acknowledge
     * the duplicate without changing anything.
     */
    if (order.payment_status === "paid") {
      return NextResponse.json({
        received: true,
      });
    }

    /*
     * Update only a currently-pending payment.
     *
     * This prevents a later/duplicate event from changing
     * an order that has moved into another payment state.
     */
    const { data: updatedOrder, error: updateError } =
      await supabase
        .from("orders")
        .update({
          payment_status: "paid",
          razorpay_payment_id:
            razorpayPaymentId,
          order_status: "placed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)
        .eq("payment_status", "pending")
        .select("id, order_number")
        .maybeSingle();

    if (updateError) {
      console.error(
        "Failed to update order from webhook:",
        JSON.stringify(updateError, null, 2)
      );

      return NextResponse.json(
        { error: "Unable to update order." },
        { status: 500 }
      );
    }

    /*
     * If no row was updated, another request may have
     * completed the payment at the same time.
     *
     * Re-read the order so duplicate webhook delivery
     * remains safely idempotent.
     */
    if (!updatedOrder) {
      const { data: latestOrder } =
        await supabase
          .from("orders")
          .select(
            "order_number, payment_status"
          )
          .eq("id", order.id)
          .single();

      if (
        latestOrder?.payment_status === "paid"
      ) {
        return NextResponse.json({
          received: true,
        });
      }

      return NextResponse.json(
        {
          error:
            "Unable to confirm payment state.",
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