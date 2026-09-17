import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound, redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

interface OrderDetailsPageProps {
  params: Promise<{ orderNumber: string }>;
}

function formatPrice(price: number | null) {
  if (price === null) {
    return "₹0";
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function OrderDetailsPage({
  params,
}: OrderDetailsPageProps) {
  const { orderNumber } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(
      `/auth/login?redirect=${encodeURIComponent(
        `/account/orders/${orderNumber}`
      )}`
    );
  }

  const admin = createAdminClient();

  const { data: order, error: orderError } = await admin
    .from("orders")
    .select(`
      id,
      order_number,
      subtotal,
      discount,
      shipping_fee,
      total,
      coupon_code,
      payment_status,
      payment_method,
      razorpay_order_id,
      razorpay_payment_id,
      order_status,
      tracking_number,
      courier_name,
      created_at
    `)
    .eq("order_number", orderNumber)
    .eq("user_id", user.id)
    .maybeSingle();

  if (orderError) {
    console.error("Failed to fetch order:", orderError);
  }

  if (!order) {
    notFound();
  }

  const { data: items, error: itemsError } = await admin
    .from("order_items")
    .select(`
      id,
      product_name,
      variant_label,
      unit_price,
      quantity,
      line_total
    `)
    .eq("order_id", order.id);

  if (itemsError) {
    console.error("Failed to fetch order items:", itemsError);
  }

  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white md:px-6 md:py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </Link>

        <div className="mt-10 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
              Order Details
            </p>

            <h1 className="mt-3 text-4xl font-black uppercase">
              {order.order_number}
            </h1>

            <p className="mt-3 text-zinc-500">
              {formatDate(order.created_at)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="border border-white/10 px-4 py-2 text-xs font-bold uppercase">
              {order.order_status}
            </span>

            <span className="border border-white/10 px-4 py-2 text-xs font-bold uppercase">
              Payment: {order.payment_status}
            </span>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-black uppercase">
            Items
          </h2>

          <div className="mt-5 border border-white/10">
            {items?.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 border-b border-white/10 p-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-bold">
                    {item.product_name}
                  </p>

                  {item.variant_label && (
                    <p className="mt-1 text-sm text-zinc-500">
                      {item.variant_label}
                    </p>
                  )}

                  <p className="mt-2 text-sm text-zinc-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-black">
                  {formatPrice(item.line_total)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-white/10 bg-zinc-950 p-6">
            <h2 className="text-xl font-black uppercase">
              Payment
            </h2>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">
                  Method
                </span>
                <span className="font-semibold uppercase">
                  {order.payment_method}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">
                  Status
                </span>
                <span className="font-semibold">
                  {order.payment_status}
                </span>
              </div>

              {order.razorpay_payment_id && (
                <div className="flex flex-col gap-1 border-t border-white/10 pt-3">
                  <span className="text-zinc-500">
                    Payment Reference
                  </span>
                  <span className="break-all text-xs text-zinc-400">
                    {order.razorpay_payment_id}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="border border-white/10 bg-zinc-950 p-6">
            <h2 className="text-xl font-black uppercase">
              Order Summary
            </h2>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Subtotal
                </span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Discount
                </span>
                <span>{formatPrice(order.discount)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Shipping
                </span>
                <span>{formatPrice(order.shipping_fee)}</span>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-black">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </section>

        {(order.tracking_number || order.courier_name) && (
          <section className="mt-6 border border-white/10 bg-zinc-950 p-6">
            <h2 className="text-xl font-black uppercase">
              Shipping
            </h2>

            <div className="mt-5 space-y-3 text-sm">
              {order.courier_name && (
                <div className="flex justify-between">
                  <span className="text-zinc-500">
                    Courier
                  </span>
                  <span>{order.courier_name}</span>
                </div>
              )}

              {order.tracking_number && (
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">
                    Tracking
                  </span>
                  <span className="break-all text-right">
                    {order.tracking_number}
                  </span>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}