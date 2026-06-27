import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { StatusBadge } from "@/components/admin/status-badge";
import { ExportVendorsButton } from "@/components/admin/export-vendors-button";

export default async function AdminVendorsPage() {
  const supabase = createServiceClient();
  const { data: vendors } = await supabase
    .from("vendor_applications")
    .select("id, business_name, booth_type, total_balance, paid, status, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-brand-ink">Vendor Applications</h1>
        <ExportVendorsButton />
      </div>

      {/* Mobile card layout */}
      <div className="mt-6 space-y-4 md:hidden">
        {vendors?.map((v) => (
          <Link
            key={v.id}
            href={`/admin/vendors/${v.id}`}
            className="glass card-hover block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-brand-ink">{v.business_name}</h2>
              <StatusBadge status={v.status} />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>{v.booth_type}</span>
              <span>Balance: {v.total_balance || "—"}</span>
              <span>Paid: {v.paid || "No"}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Submitted {new Date(v.created_at).toLocaleDateString()}
            </p>
          </Link>
        ))}
        {(!vendors || vendors.length === 0) && (
          <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
            No vendor applications yet.
          </div>
        )}
      </div>

      {/* Desktop table layout */}
      <div className="mt-6 hidden overflow-x-auto rounded-2xl glass md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">Business</th>
              <th className="px-4 py-3">Booth Type</th>
              <th className="px-4 py-3">Total Balance</th>
              <th className="px-4 py-3">Paid</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Submitted Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {vendors?.map((v) => (
              <tr key={v.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{v.business_name}</td>
                <td className="px-4 py-3">{v.booth_type}</td>
                <td className="px-4 py-3">{v.total_balance || "—"}</td>
                <td className="px-4 py-3">{v.paid || "No"}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={v.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(v.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/vendors/${v.id}`}
                    className="text-brand-red hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {(!vendors || vendors.length === 0) && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No vendor applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
