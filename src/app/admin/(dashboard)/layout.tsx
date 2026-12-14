import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminPage } from "@/lib/auth";
import { openCounts } from "@/lib/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Administration",
    template: "%s | Consultancy Admin",
  },
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdminPage("/admin");
  const counts = await openCounts();

  return (
    <AdminShell
      user={{ name: user.name, email: user.email, role: user.role }}
      counts={counts}
    >
      {children}
    </AdminShell>
  );
}
