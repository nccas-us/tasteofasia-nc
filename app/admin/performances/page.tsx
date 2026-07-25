import { createServiceClient } from "@/lib/supabase/service";
import { ExportPerformancesButton } from "@/components/admin/export-performances-button";
import { PerformanceTable } from "@/components/admin/performance-table";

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

      <PerformanceTable rows={performances ?? []} />
    </div>
  );
}
