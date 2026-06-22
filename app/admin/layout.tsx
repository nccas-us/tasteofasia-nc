import Link from "next/link";
import { requireAdmin } from "@/lib/supabase/admin";
import { AdminSignOut } from "@/components/admin/sign-out";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen">
      <nav className="glass-strong border-b-0 rounded-b-2xl mx-2">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-lg font-bold text-brand-red">
              Admin
            </Link>
            <div className="hidden gap-4 text-sm md:flex">
              <Link href="/admin/vendors" className="text-muted-foreground hover:text-brand-ink">
                Vendors
              </Link>
              <Link href="/admin/performances" className="text-muted-foreground hover:text-brand-ink">
                Performances
              </Link>
              <Link href="/admin/messages" className="text-muted-foreground hover:text-brand-ink">
                Messages
              </Link>
              <Link href="/admin/users" className="text-muted-foreground hover:text-brand-ink">
                Users
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-muted-foreground sm:inline">
              {session.firstName
                ? `${session.firstName} ${session.lastName}`.trim()
                : session.email}
            </span>
            <AdminSignOut />
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-[1200px] px-4 py-8">{children}</main>
    </div>
  );
}
