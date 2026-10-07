import {
  ArrowUpRight,
  CircleDollarSign,
  Package,
  RotateCcw,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

const metrics = [
  {
    label: "Revenue",
    value: "₹0",
    change: "Awaiting live sales",
    icon: CircleDollarSign,
  },
  {
    label: "Orders",
    value: "0",
    change: "No orders yet",
    icon: ShoppingBag,
  },
  {
    label: "Products",
    value: "0",
    change: "Catalogue connected next",
    icon: Package,
  },
  {
    label: "Returns",
    value: "0",
    change: "No pending returns",
    icon: RotateCcw,
  },
];

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <section className="mb-8">
        <div className="kong-eyebrow text-[var(--kong-copper-dark)]">
          SUPER ADMIN / OVERVIEW
        </div>

        <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              The Kong control center.
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--kong-muted)] sm:text-base">
              Manage the entire Kong Nutrition operation from one place —
              catalogue, orders, inventory, marketing, returns, refunds and
              reporting.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white/60 px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-[var(--kong-success)]" />
            <span className="kong-technical text-[var(--kong-muted)]">
              SYSTEM OPERATIONAL
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-white/70 p-5 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                  <Icon size={19} strokeWidth={1.7} />
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-[var(--kong-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>

              <div className="mt-8">
                <div className="kong-eyebrow text-[var(--kong-muted)]">
                  {metric.label}
                </div>

                <div className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em]">
                  {metric.value}
                </div>

                <div className="mt-2 text-xs text-[var(--kong-muted)]">
                  {metric.change}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <article className="min-h-[360px] rounded-2xl border border-[var(--border-subtle)] bg-white/70 p-6 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="kong-eyebrow text-[var(--kong-muted)]">
                SALES PERFORMANCE
              </div>
              <h2 className="mt-2 text-2xl font-semibold">
                Revenue overview
              </h2>
            </div>

            <TrendingUp
              size={20}
              className="text-[var(--kong-copper-dark)]"
            />
          </div>

          <div className="flex h-[260px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--kong-stone-light)]">
                <TrendingUp
                  size={22}
                  className="text-[var(--kong-plum)]"
                />
              </div>

              <p className="font-display text-lg font-semibold">
                Sales analytics will appear here
              </p>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--kong-muted)]">
                The live commerce data layer will connect to this dashboard
                as we build the order and reporting modules.
              </p>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--kong-plum)] p-6 text-[var(--kong-porcelain)] shadow-[var(--shadow-medium)]">
          <div className="kong-eyebrow text-[var(--kong-copper-light)]">
            ACTION CENTER
          </div>

          <h2 className="mt-2 text-2xl font-semibold">
            Nothing waiting.
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/60">
            Important operational tasks such as low stock, pending orders,
            returns and failed refunds will surface here.
          </p>

          <div className="mt-8 space-y-3">
            {[
              "Inventory alerts",
              "Orders requiring action",
              "Returns awaiting inspection",
              "Refunds requiring review",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <span className="text-sm text-white/70">{item}</span>
                <span className="font-mono text-xs text-white/35">0</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
