import { notFound } from "next/navigation";
import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { AdminPerformanceEditForm } from "@/components/admin/admin-performance-edit-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminPerformanceEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createServiceClient();
  const { data: perf } = await supabase
    .from("performance_applications")
    .select("*")
    .eq("id", id)
    .single();

  if (!perf) notFound();

  return (
    <div>
      <Link
        href={`/admin/performances/${id}`}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Performance
      </Link>

      <h1 className="text-2xl font-bold text-brand-ink">
        Edit: {perf.group_name}
      </h1>

      <div className="mt-6 glass rounded-2xl p-6">
        <AdminPerformanceEditForm perf={perf} />
      </div>
    </div>
  );
}
