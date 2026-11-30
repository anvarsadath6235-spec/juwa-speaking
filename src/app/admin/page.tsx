import { Suspense } from "react";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import {
  listAdminAccounts,
  MAX_ADMIN_ACCOUNTS,
  requireAdminSession,
} from "@/lib/adminStore";
import { getSiteContent } from "@/lib/contentStore";

async function AdminGate() {
  const session = await requireAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const initialContent = await getSiteContent();
  const initialAdmins =
    session.role === "OWNER" ? await listAdminAccounts() : [];

  return (
    <AdminDashboard
      currentUser={{
        userId: session.userId,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialContent={initialContent}
      initialAdmins={initialAdmins}
      maxAdmins={MAX_ADMIN_ACCOUNTS}
    />
  );
}

export default async function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#071326] text-sm text-[#E2C15A]">
          Verifying admin session...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
