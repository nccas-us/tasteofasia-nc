import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { CreateUserForm } from "@/components/admin/create-user-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminUsersPage() {
  const supabase = createServiceClient();
  const { data: users } = await supabase
    .from("admin_users")
    .select("id, first_name, last_name, email, role, created_at")
    .order("created_at", { ascending: true });

  return (
    <div>
      <Link
        href="/admin"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Dashboard
      </Link>

      <h1 className="text-2xl font-bold text-brand-ink">Admin Users</h1>

      {/* Existing Users */}
      <div className="mt-6 overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((u) => (
              <tr key={u.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">
                  {[u.first_name, u.last_name].filter(Boolean).join(" ") || "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                <td className="px-4 py-3 capitalize">{u.role}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(u.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {(!users || users.length === 0) && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  No admin users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Create New User */}
      <div className="mt-8 rounded-lg border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-brand-ink">
          Create New Admin User
        </h2>
        <CreateUserForm />
      </div>
    </div>
  );
}
