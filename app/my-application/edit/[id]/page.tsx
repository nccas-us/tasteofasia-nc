import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { createServiceClient } from "@/lib/supabase/service";
import { Section, SectionHeading } from "@/components/site/section";
import { VendorEditForm } from "@/components/forms/vendor-edit-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Edit Application",
  description: "Edit your vendor application.",
};

export default async function EditApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getVendorSession();
  if (!session) redirect("/my-application");

  const { id } = await params;
  const supabase = createServiceClient();
  const { data: application } = await supabase
    .from("vendor_applications")
    .select("*")
    .eq("id", id)
    .single();

  if (!application || application.email !== session.email) notFound();

  return (
    <Section>
      <Link
        href="/my-application/view"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "mb-4"
        )}
      >
        &larr; Back to My Applications
      </Link>
      <SectionHeading>Edit Application</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        Update your vendor application details below.
      </p>
      <div className="mt-10">
        <VendorEditForm application={application} />
      </div>
    </Section>
  );
}
