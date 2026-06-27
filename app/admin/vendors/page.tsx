import { createServiceClient } from "@/lib/supabase/service";
import { ExportVendorsButton } from "@/components/admin/export-vendors-button";
import { VendorTable } from "@/components/admin/vendor-table";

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

      <VendorTable vendors={vendors ?? []} />
    </div>
  );
}
