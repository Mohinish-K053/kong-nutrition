import Link from "next/link";
import { CheckCircle2, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SuccessPageProps {
  searchParams: Promise<{
    order?: string;
  }>;
}

export default async function SuccessPage({
  searchParams,
}: SuccessPageProps) {
  const params = await searchParams;
  const orderNumber = params.order;

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <CheckCircle2
          className="mx-auto text-green-500"
          size={72}
        />

        <p className="mt-8 text-sm font-bold tracking-[0.3em] text-red-500">
          KONG NUTRITION
        </p>

        <h1 className="mt-4 text-5xl font-black uppercase md:text-6xl">
          Order Confirmed
        </h1>

        <p className="mt-6 text-lg text-zinc-400">
          Thank you for your order. Your KONG performance
          nutrition is on its way.
        </p>

        {orderNumber && (
          <div className="mx-auto mt-8 max-w-md border border-white/10 bg-zinc-950 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Order Number
            </p>

            <p className="mt-2 text-xl font-black text-red-500">
              {orderNumber}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/shop">
            <Button type="button">
              <ShoppingBag className="mr-2" size={18} />
              Continue Shopping
            </Button>
          </Link>

          <Link href="/account">
            <Button type="button" variant="outline">
              View My Orders
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}