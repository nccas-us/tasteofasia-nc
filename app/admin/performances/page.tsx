import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { StatusBadge } from "@/components/admin/status-badge";
import { ExportPerformancesButton } from "@/components/admin/export-performances-button";

export default async function AdminPerformancesPage() {
  const supabase = createServiceClient();
  const { data: performances } = await supabase
    .from("performance_applications")
    .select(
      "id, group_name, email, performance_type, performance_title, status, created_at"
    )
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-brand-ink">
          Performance Applications
        </h1>
        <ExportPerformancesButton />
      </div>

      {/* Mobile card layout */}
      <div className="mt-6 space-y-4 md:hidden">
        {performances?.map((p) => (
          <Link
            key={p.id}
            href={`/admin/performances/${p.id}`}
            className="glass card-hover block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-brand-ink">{p.group_name}</h2>
              <StatusBadge status={p.status} />
            </div>
            {p.performance_title && (
              <p className="mt-1 text-sm text-brand-ink">
                {p.performance_title}
              </p>
            )}
            <p className="mt-1 text-sm text-muted-foreground">{p.email}</p>
            <div className="mt-2 text-xs text-muted-foreground">
              <span>{p.performance_type}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Submitted {new Date(p.created_at).toLocaleDateString()}
            </p>
          </Link>
        ))}
        {(!performances || performances.length === 0) && (
          <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
            No performance applications yet.
          </div>
        )}
      </div>

      {/* Desktop table layout */}
      <div className="mt-6 hidden overflow-x-auto rounded-2xl glass md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">Group</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Classification</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Submitted Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {performances?.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{p.group_name}</td>
                <td className="px-4 py-3">{p.performance_title}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.email}</td>
                <td className="px-4 py-3">{p.performance_type}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(p.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/performances/${p.id}`}
                    className="text-brand-red hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {(!performances || performances.length === 0) && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No performance applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
