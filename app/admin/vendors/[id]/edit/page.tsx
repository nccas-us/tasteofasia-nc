import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminVendorEditForm } from "@/components/admin/admin-vendor-edit-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminVendorEditPage({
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

  return (
    <div>
      <Link
        href={`/admin/vendors/${id}`}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Vendor
      </Link>

      <h1 className="text-2xl font-bold text-brand-ink">
        Edit: {vendor.business_name}
      </h1>

      <div className="mt-6 rounded-lg border bg-white p-6">
        <AdminVendorEditForm vendor={vendor} />
      </div>
    </div>
  );
}
