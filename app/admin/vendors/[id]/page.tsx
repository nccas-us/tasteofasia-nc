import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { StatusSelect } from "@/components/admin/status-select";
import { AdminNotes } from "@/components/admin/admin-notes";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminVendorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: vendor } = await supabase
    .from("vendor_applications")
    .select("*")
    .eq("id", id)
    .single();

  if (!vendor) notFound();

  const fields = [
    { label: "Business Name", value: vendor.business_name },
    { label: "Vendor Type", value: vendor.vendor_type },
    { label: "Cuisine / Category", value: vendor.cuisine_category },
    { label: "Menu / Products", value: vendor.menu_products },
    { label: "Contact Name", value: vendor.contact_name },
    { label: "Email", value: vendor.email },
    { label: "Phone", value: vendor.phone },
    { label: "Needs Electricity", value: vendor.needs_electricity ? "Yes" : "No" },
    { label: "Needs Tent", value: vendor.needs_tent ? "Yes" : "No" },
    { label: "Food Truck", value: vendor.is_food_truck ? "Yes" : "No" },
    { label: "Permit Notes", value: vendor.permit_notes },
    { label: "Insurance Notes", value: vendor.insurance_notes },
    { label: "Additional Notes", value: vendor.notes },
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

      <div className="rounded-lg border bg-white p-6">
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
            table="vendor_applications"
            id={vendor.id}
            initialNotes={vendor.admin_notes}
          />
        </div>
      </div>
    </div>
  );
}
