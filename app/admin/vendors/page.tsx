import { createServiceClient } from "@/lib/supabase/service";
import { ExportVendorsButton } from "@/components/admin/export-vendors-button";
import { VendorTable } from "@/components/admin/vendor-table";

export default async function AdminVendorsPage() {
  const supabase = createServiceClient();
  const { data: vendors } = await supabase
    .from("vendor_applications")
    .select("id, business_name, booth_type, total_balance, paid, status, created_at")
    .order("created_at", { ascending: false });

  const vendorRows = vendors ?? [];

  // Booth code(s) assigned to each application, for the Booth # column.
  const boothByVendor: Record<string, string[]> = {};
  const vendorIds = vendorRows.map((v) => v.id);
  if (vendorIds.length > 0) {
    const { data: boothRows } = await supabase
      .from("booths")
      .select("code, application_id")
      .in("application_id", vendorIds);
    for (const row of boothRows ?? []) {
      (boothByVendor[row.application_id] ??= []).push(row.code);
    }
  }
  const rows = vendorRows.map((v) => ({
    ...v,
    booth_code: (boothByVendor[v.id] ?? []).join(", "),
  }));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-brand-ink">Vendor Applications</h1>
        <ExportVendorsButton />
      </div>

      <VendorTable vendors={rows} />
    </div>
  );
}
