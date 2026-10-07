"use client";

import {
  Bell,
  Menu,
  Search,
} from "lucide-react";

interface AdminTopbarProps {
  adminName: string;
  adminEmail: string;
}

export function AdminTopbar({
  adminName,
  adminEmail,
}: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[rgba(245,241,234,0.88)] backdrop-blur-xl">
      <div className="flex h-[82px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/60 lg:hidden"
            aria-label="Open admin navigation"
          >
            <Menu size={19} />
          </button>

          <div className="hidden sm:block">
            <div className="kong-eyebrow text-[var(--kong-muted)]">
              KONG NUTRITION
            </div>
            <div className="mt-1 font-display text-lg font-semibold">
              Control Center
            </div>
          </div>
        </div>

        <div className="hidden max-w-md flex-1 md:flex">
          <div className="flex w-full items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-white/70 px-4 py-2.5">
            <Search
              size={17}
              className="text-[var(--kong-muted)]"
            />
            <span className="text-sm text-[var(--kong-muted)]">
              Search orders, products, customers...
            </span>
            <span className="ml-auto hidden rounded-md border border-[var(--border-subtle)] px-2 py-1 font-mono text-[10px] text-[var(--kong-muted)] lg:block">
              /
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/60 transition hover:border-[var(--border-medium)] hover:bg-white"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--kong-copper)]" />
          </button>

          <div className="hidden h-10 w-px bg-[var(--border-subtle)] sm:block" />

          <div className="hidden text-right sm:block">
            <div className="text-sm font-semibold">
              {adminName}
            </div>
            <div className="text-xs text-[var(--kong-muted)]">
              {adminEmail}
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--kong-plum)] font-display text-sm font-semibold text-[var(--kong-porcelain)]">
            K
          </div>
        </div>
      </div>
    </header>
  );
}
