import { notFound } from "next/navigation";
import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { StatusSelect } from "@/components/admin/status-select";
import { AdminNotes } from "@/components/admin/admin-notes";
import { DeleteButton } from "@/components/admin/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminPerformanceDetailPage({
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

  const fields = [
    { label: "Performance Team", value: perf.group_name },
    { label: "Team Introduction", value: perf.group_bio },
    { label: "Contact Name", value: perf.contact_name },
    { label: "Email", value: perf.email },
    { label: "Phone", value: perf.phone },
    { label: "Classification", value: perf.performance_type },
    { label: "Performance Title", value: perf.performance_title },
    { label: "Performance Description", value: perf.performance_description },
    { label: "Duration (mm:ss)", value: perf.duration },
    { label: "Number of Performers", value: perf.performer_count?.toString() },
    { label: "Performed Before?", value: perf.performed_before },
    { label: "Age Range / Under 18", value: perf.age_range },
    { label: "Equipment Needed", value: perf.equipment_needs },
    { label: "Preferred Time (1st)", value: perf.preferred_time_first },
    { label: "Preferred Time (2nd)", value: perf.preferred_time_second },
    { label: "1:30pm Cultural Parade", value: perf.parade_participation },
    {
      label: "Website / Video Link",
      value: perf.video_pending
        ? "Will submit video later"
        : perf.video_links,
    },
    {
      label: "Disclosures Agreed",
      value: perf.disclosure_agreed ? "Yes" : "No",
    },
    { label: "Waiver Signed By", value: perf.waiver_agreement_name },
    { label: "Waiver Signed Date", value: perf.waiver_signed_date },
    { label: "Submitted", value: new Date(perf.created_at).toLocaleString() },
  ];

  return (
    <div>
      <Link
        href="/admin/performances"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Performances
      </Link>

      <div className="glass rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-brand-ink">
            {perf.group_name}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Status:</span>
            <StatusSelect
              table="performance_applications"
              id={perf.id}
              currentStatus={perf.status}
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/admin/performances/${perf.id}/edit`}
            className={cn(buttonVariants({ size: "sm" }), "bg-brand-red hover:bg-brand-red/90")}
          >
            Edit
          </Link>
          <DeleteButton table="performance_applications" id={perf.id} />
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-1 text-sm text-brand-ink">
                {f.value || "—"}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <h2 className="mb-2 text-sm font-semibold text-brand-ink">
            Admin Notes
          </h2>
          <AdminNotes
            table="performance_applications"
            id={perf.id}
            initialNotes={perf.admin_notes}
          />
        </div>
      </div>
    </div>
  );
}
