import { createServiceClient } from "@/lib/supabase/service";
import * as XLSX from "xlsx";

export async function GET() {
  const supabase = createServiceClient();
  const { data: vendors, error } = await supabase
    .from("vendor_applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !vendors) {
    return new Response("Failed to fetch vendor applications", { status: 500 });
  }

  // Booth code(s) assigned to each application, for the Booth # column.
  const boothByVendor: Record<string, string[]> = {};
  const vendorIds = vendors.map((v) => v.id);
  if (vendorIds.length > 0) {
    const { data: boothRows } = await supabase
      .from("booths")
      .select("code, application_id")
      .in("application_id", vendorIds);
    for (const row of boothRows ?? []) {
      (boothByVendor[row.application_id] ??= []).push(row.code);
    }
  }

  const rows = vendors.map((v) => ({
    "Business Name": v.business_name ?? "",
    "First & Last Name": v.first_last_name ?? "",
    Email: v.email ?? "",
    Phone: v.phone ?? "",
    "Main Contact": v.main_contact ?? "",
    "Asian Country": v.asian_country ?? "",
    "Non-Profit": v.is_nonprofit ?? "",
    "Items Selling": v.items_selling ?? "",
    "Booth Type": v.booth_type ?? "",
    "Booth #": (boothByVendor[v.id] ?? []).join(", "),
    "Service Window": v.service_window ?? "",
    "Truck Dimensions": v.truck_dimensions ?? "",
    Tables: v.tables ?? 0,
    "Electrical Outlets": v.electrical_outlets ?? 0,
    Chairs: v.chairs ?? 0,
    Tents: v.tents ?? 0,
    "Discount Adjustment": Number(v.discount_adjustment ?? 0),
    "Adjustment Reason": v.adjustment_reason ?? "",
    "Total Balance": v.total_balance ?? "",
    Paid: v.paid ?? "No",
    Status: v.status ?? "",
    "Signature Date": v.signature ?? "",
    "Agreement Name": v.agreement_name ?? "",
    "Admin Notes": v.admin_notes ?? "",
    "Submitted Date": v.created_at
      ? new Date(v.created_at).toLocaleDateString()
      : "",
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Vendor Applications");

  const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

  return new Response(buf, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="vendor-applications-${new Date().toISOString().slice(0, 10)}.xlsx"`,
    },
  });
}
