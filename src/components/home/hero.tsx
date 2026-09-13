import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(225,6,0,0.18),transparent_35%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-6 py-20 md:min-h-[calc(100vh-5rem)]">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-bold tracking-[0.35em] text-red-500">
            ENGINEERED FOR PERFORMANCE
          </p>

          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            FUEL YOUR
            <br />
            <span className="text-red-500">NEXT LEVEL.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400 md:text-lg">
            Premium sports nutrition designed to support strength, performance,
            recovery, and your everyday training goals.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/shop">
              <Button>
                SHOP NOW
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>

            <Link
              href="/goals"
              className="text-sm font-bold text-zinc-300 transition-colors hover:text-red-500"
            >
              EXPLORE BY GOAL →
            </Link>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-black text-white">20+</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-zinc-500">
                PRODUCTS
              </p>
            </div>

            <div>
              <p className="text-2xl font-black text-white">42+</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-zinc-500">
                VARIANTS
              </p>
            </div>

            <div>
              <p className="text-2xl font-black text-white">100%</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-zinc-500">
                PERFORMANCE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}