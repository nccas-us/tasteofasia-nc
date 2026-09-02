import { notFound } from "next/navigation";
import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { StatusSelect } from "@/components/admin/status-select";
import { AdminNotes } from "@/components/admin/admin-notes";
import { AdminBoothAssign } from "@/components/admin/admin-booth-assign";
import { DeleteButton } from "@/components/admin/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatCurrency, parseDiscountAdjustment } from "@/lib/constants";
import { getBoothMap, getApplicationBoothCodes } from "@/lib/actions/booth";

export default async function AdminVendorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createServiceClient();
  const { data: vendor } = await supabase
    .from("vendor_applications")
    .select("*")
    .eq("id", id)
    .single();

  if (!vendor) notFound();

  const [boothMap, boothCodes] = await Promise.all([
    getBoothMap({ admin: true }),
    getApplicationBoothCodes(vendor.id),
  ]);

  const fields = [
    { label: "Name", value: vendor.first_last_name },
    { label: "Email", value: vendor.email },
    { label: "Phone", value: vendor.phone },
    { label: "Main Contact", value: vendor.main_contact },
    { label: "Business Name", value: vendor.business_name },
    { label: "Asian Country", value: vendor.asian_country },
    { label: "Non-profit", value: vendor.is_nonprofit },
    { label: "Items Selling", value: vendor.items_selling },
    { label: "Booth Type", value: vendor.booth_type },
    { label: "Service Window", value: vendor.service_window },
    { label: "Truck Dimensions", value: vendor.truck_dimensions },
    { label: "Tables", value: vendor.tables },
    { label: "Electrical Outlets (110V)", value: vendor.electrical_outlets },
    { label: "Chairs", value: vendor.chairs },
    { label: "Tents", value: vendor.tents },
    {
      label: "Discount Adjustment",
      value: formatCurrency(parseDiscountAdjustment(vendor.discount_adjustment)),
    },
    { label: "Adjustment Reason", value: vendor.adjustment_reason },
    { label: "Total Balance", value: vendor.total_balance },
    { label: "Paid", value: vendor.paid },
    { label: "Signature", value: vendor.signature },
    { label: "Agreement Name", value: vendor.agreement_name },
    { label: "Submitted", value: new Date(vendor.created_at).toLocaleString() },
  ];

  return (
    <div>
      <Link
        href="/admin/vendors"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Vendors
      </Link>

      <div className="glass rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-brand-ink">
            {vendor.business_name}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Status:</span>
            <StatusSelect
              table="vendor_applications"
              id={vendor.id}
              currentStatus={vendor.status}
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/admin/vendors/${vendor.id}/edit`}
            className={cn(buttonVariants({ size: "sm" }), "bg-brand-red hover:bg-brand-red/90")}
          >
            Edit
          </Link>
          <DeleteButton table="vendor_applications" id={vendor.id} />
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-1 text-sm text-brand-ink whitespace-pre-line">
                {f.value ?? "—"}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <h2 className="mb-2 text-sm font-semibold text-brand-ink">
            Booth Assignment
          </h2>
          <AdminBoothAssign
            applicationId={vendor.id}
            boothType={vendor.booth_type ?? ""}
            booths={boothMap}
            currentCodes={boothCodes}
          />
        </div>

        <div className="mt-8">
          <h2 className="mb-2 text-sm font-semibold text-brand-ink">
            Admin Notes
          </h2>
          <AdminNotes
            table="vendor_applications"
            id={vendor.id}
            initialNotes={vendor.admin_notes}
          />
        </div>
      </div>
    </div>
  );
}
