"use client";

import type { ReactNode } from "react";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminTopbar } from "@/components/admin/admin-topbar";

interface AdminShellProps {
  children: ReactNode;
  adminName: string;
  adminEmail: string;
}

export function AdminShell({
  children,
  adminName,
  adminEmail,
}: AdminShellProps) {
  return (
    <div className="min-h-screen bg-[var(--kong-porcelain)] text-[var(--kong-ink)]">
      <AdminSidebar />

      <div className="min-h-screen lg:pl-[280px]">
        <AdminTopbar
          adminName={adminName}
          adminEmail={adminEmail}
        />

        <main className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
