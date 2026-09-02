import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { createServiceClient } from "@/lib/supabase/service";
import { Section, SectionHeading } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getBoothMap, getApplicationBoothCodes } from "@/lib/actions/booth";
import { VendorBoothForm } from "@/components/booth-map/vendor-booth-form";

export const metadata: Metadata = {
  title: "Select Your Booth",
  description: "Choose your booth location on the festival map.",
};

export const dynamic = "force-dynamic";

export default async function SelectBoothPage({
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
    .select("id, email, business_name, booth_type")
    .eq("id", id)
    .single();

  if (!application || application.email !== session.email) notFound();

  const [booths, currentCodes] = await Promise.all([
    getBoothMap(),
    getApplicationBoothCodes(id),
  ]);

  return (
    <Section>
      <Link
        href="/my-application/view"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to My Applications
      </Link>
      <SectionHeading>Select Your Booth</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        {application.business_name}
        {application.booth_type ? ` — ${application.booth_type}` : ""}
      </p>
      <div className="mt-10">
        <VendorBoothForm
          applicationId={application.id}
          boothType={application.booth_type ?? ""}
          booths={booths}
          currentCodes={currentCodes}
        />
      </div>
    </Section>
  );
}
