import Link from "next/link";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

function formatPrice(price: number | null) {
  if (price === null) {
    return "₹0";
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function OrdersPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?redirect=/account/orders");
  }

  const admin = createAdminClient();

  const { data: orders, error } = await admin
    .from("orders")
    .select(`
      id,
      order_number,
      subtotal,
      discount,
      shipping_fee,
      total,
      payment_status,
      payment_method,
      order_status,
      created_at
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch customer orders:", error);
  }

  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white md:px-6 md:py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/account"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Account
        </Link>

        <div className="mt-10">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
            Account
          </p>

          <h1 className="mt-3 wrap-break-words text-3xl font-black uppercase leading-tight sm:text-4xl md:text-5xl">
            My Orders
          </h1>
        </div>

        {!orders || orders.length === 0 ? (
          <div className="mt-10 border border-white/10 bg-zinc-950 p-10 text-center">
            <ShoppingBag
              size={42}
              className="mx-auto text-zinc-600"
            />

            <h2 className="mt-6 text-2xl font-black uppercase">
              No Orders Yet
            </h2>

            <p className="mt-3 text-zinc-500">
              Your KONG orders will appear here after checkout.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center rounded-md bg-red-600 px-6 py-3 font-bold hover:bg-red-500"
            >
              Shop Products
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/account/orders/${encodeURIComponent(
                  order.order_number
                )}`}
                className="block border border-white/10 bg-zinc-950 p-6 transition-colors hover:border-red-500"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Order
                    </p>

                    <h2 className="mt-1 text-xl font-black">
                      {order.order_number}
                    </h2>

                    <p className="mt-2 text-sm text-zinc-500">
                      {formatDate(order.created_at)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-bold uppercase">
                    <span className="border border-white/10 px-3 py-2">
                      {order.order_status}
                    </span>

                    <span className="border border-white/10 px-3 py-2">
                      Payment: {order.payment_status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-6 md:block md:text-right">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500">
                        Total
                      </p>

                      <p className="mt-1 text-xl font-black">
                        {formatPrice(order.total)}
                      </p>
                    </div>

                    <ArrowRight
                      size={18}
                      className="md:ml-auto md:mt-3"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}