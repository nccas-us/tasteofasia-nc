import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { createServiceClient } from "@/lib/supabase/service";
import { Section, SectionHeading } from "@/components/site/section";
import { PerformanceEditForm } from "@/components/forms/performance-edit-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Edit Performance Application",
  description: "Edit your performance application.",
};

export default async function EditPerformanceApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getVendorSession();
  if (!session) redirect("/my-application");

  const { id } = await params;
  const supabase = createServiceClient();
  const { data: application } = await supabase
    .from("performance_applications")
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
      <SectionHeading>Edit Performance Application</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        Update your performance application details below.
      </p>
      <div className="mt-10">
        <PerformanceEditForm application={application} />
      </div>
    </Section>
  );
}
