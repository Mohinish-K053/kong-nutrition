import crypto from "crypto";
import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";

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
     * Read the raw request body.
     * Razorpay signature verification must use
     * the raw webhook payload.
     */
    const rawBody = await request.text();

    const expectedSignature =
      crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");

    const signaturesMatch =
      expectedSignature.length === signature.length &&
      crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(signature)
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

    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
            status?: string;
          };
        };
        order?: {
          entity?: {
            id?: string;
            status?: string;
          };
        };
      };
    };

    const eventName = event.event;

    /*
     * We only act on payment.captured.
     * The checkout verification endpoint already
     * handles the immediate customer flow.
     *
     * The webhook provides an independent server-side
     * confirmation from Razorpay.
     */
    if (eventName === "payment.captured") {
      const payment =
        event.payload?.payment?.entity;

      const razorpayOrderId = payment?.order_id;
      const razorpayPaymentId = payment?.id;

      if (!razorpayOrderId || !razorpayPaymentId) {
        return NextResponse.json({
          received: true,
        });
      }

      const supabase = createAdminClient();

      const { data: order, error: orderError } =
        await supabase
          .from("orders")
          .select(`
            id,
            order_number,
            payment_status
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
       * Razorpay may retry webhooks.
       * If the order is already paid, there is
       * nothing else to do.
       */
      if (!order || order.payment_status === "paid") {
        return NextResponse.json({
          received: true,
        });
      }

      const { error: updateError } =
        await supabase
          .from("orders")
          .update({
            payment_status: "paid",
            razorpay_payment_id:
              razorpayPaymentId,
            order_status: "placed",
            updated_at: new Date().toISOString(),
          })
          .eq("id", order.id);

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
    }

    /*
     * Always acknowledge valid webhook events.
     * Razorpay can send several different events,
     * and events we don't currently need are safely
     * ignored.
     */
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