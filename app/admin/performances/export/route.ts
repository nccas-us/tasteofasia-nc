import { createServiceClient } from "@/lib/supabase/service";
import { requireAdmin } from "@/lib/supabase/admin";
import * as XLSX from "xlsx";

export async function GET() {
  await requireAdmin();

  const supabase = createServiceClient();
  const { data: performances, error } = await supabase
    .from("performance_applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !performances) {
    return new Response("Failed to fetch performance applications", {
      status: 500,
    });
  }

  const rows = performances.map((p) => ({
    "Performance Team": p.group_name ?? "",
    "Team Introduction": p.group_bio ?? "",
    "Contact Name": p.contact_name ?? "",
    Email: p.email ?? "",
    Phone: p.phone ?? "",
    Classification: p.performance_type ?? "",
    "Performance Title": p.performance_title ?? "",
    "Performance Description": p.performance_description ?? "",
    "Duration (mm:ss)": p.duration ?? "",
    "Number of Performers": p.performer_count ?? "",
    "Performed Before": p.performed_before ?? "",
    "Age Range / Under 18": p.age_range ?? "",
    "Equipment Needed": p.equipment_needs ?? "",
    "Preferred Time (1st)": p.preferred_time_first ?? "",
    "Preferred Time (2nd)": p.preferred_time_second ?? "",
    "1:30pm Cultural Parade": p.parade_participation ?? "",
    "Video Link": p.video_pending ? "Will submit later" : p.video_links ?? "",
    "Disclosures Agreed": p.disclosure_agreed ? "Yes" : "No",
    "Waiver Signed By": p.waiver_agreement_name ?? "",
    "Waiver Signed Date": p.waiver_signed_date ?? "",
    Status: p.status ?? "",
    "Admin Notes": p.admin_notes ?? "",
    "Submitted Date": p.created_at
      ? new Date(p.created_at).toLocaleDateString()
      : "",
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Performance Applications");

  const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

  return new Response(buf, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="performance-applications-${new Date().toISOString().slice(0, 10)}.xlsx"`,
    },
  });
}
