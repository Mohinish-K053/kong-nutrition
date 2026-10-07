"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Boxes,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  FileText,
  Gift,
  LayoutDashboard,
  Megaphone,
  Package,
  Percent,
  RotateCcw,
  Settings,
  ShoppingBag,
  Tags,
  Users,
  X,
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Commerce",
    items: [
      {
        label: "Orders",
        href: "/admin/orders",
        icon: ClipboardList,
      },
      {
        label: "Products",
        href: "/admin/products",
        icon: Package,
      },
      {
        label: "Categories",
        href: "/admin/categories",
        icon: Tags,
      },
      {
        label: "Inventory",
        href: "/admin/inventory",
        icon: Boxes,
      },
      {
        label: "Customers",
        href: "/admin/customers",
        icon: Users,
      },
    ],
  },
  {
    label: "Returns & Finance",
    items: [
      {
        label: "Returns",
        href: "/admin/returns",
        icon: RotateCcw,
      },
      {
        label: "Refunds",
        href: "/admin/refunds",
        icon: CircleDollarSign,
      },
      {
        label: "Invoices",
        href: "/admin/invoices",
        icon: FileText,
      },
    ],
  },
  {
    label: "Marketing",
    items: [
      {
        label: "Offers",
        href: "/admin/offers",
        icon: Megaphone,
      },
      {
        label: "Coupons",
        href: "/admin/coupons",
        icon: Percent,
      },
      {
        label: "Bundles",
        href: "/admin/bundles",
        icon: Gift,
      },
      {
        label: "Goals",
        href: "/admin/goals",
        icon: ShoppingBag,
      },
    ],
  },
  {
    label: "Business",
    items: [
      {
        label: "Reports",
        href: "/admin/reports",
        icon: BarChart3,
      },
      {
        label: "Settings",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] border-r border-white/10 bg-[var(--kong-plum-deep)] text-[var(--kong-porcelain)] lg:block">
      <div className="flex h-full flex-col">
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-7">
          <Link href="/admin" className="group">
            <div className="font-display text-xl font-semibold tracking-[-0.04em]">
              KONG
            </div>
            <div className="kong-eyebrow mt-1 text-[var(--kong-copper-light)]">
              ADMIN CONTROL
            </div>
          </Link>

          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <span className="h-2 w-2 rounded-full bg-[var(--kong-copper)]" />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          {navigation.map((section) => (
            <div key={section.label} className="mb-7">
              <div className="kong-eyebrow px-3 pb-2 text-white/40">
                {section.label}
              </div>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/admin" &&
                      pathname.startsWith(`${item.href}/`));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={[
                        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200",
                        active
                          ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(196,151,126,0.18)]"
                          : "text-white/60 hover:bg-white/5 hover:text-white",
                      ].join(" ")}
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        className={
                          active
                            ? "text-[var(--kong-copper-light)]"
                            : "text-white/40 group-hover:text-white/70"
                        }
                      />

                      <span className="flex-1">{item.label}</span>

                      <ChevronRight
                        size={14}
                        className={[
                          "transition-transform duration-200",
                          active
                            ? "translate-x-0 text-[var(--kong-copper-light)]"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-50",
                        ].join(" ")}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="kong-eyebrow text-white/40">
              SYSTEM
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--kong-success)]" />
              Admin services active
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
