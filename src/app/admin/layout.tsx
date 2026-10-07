import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?redirect=/admin");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  if (error || profile?.role !== "super_admin") {
    redirect("/");
  }

  return (
    <AdminShell
      adminName={profile.full_name || "Kong Admin"}
      adminEmail={user.email ?? ""}
    >
      {children}
    </AdminShell>
  );
}
