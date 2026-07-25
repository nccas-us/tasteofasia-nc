import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Section, SectionHeading } from "@/components/site/section";
import { VerifyEmailForm } from "@/components/forms/verify-email-form";
import { getVendorSession } from "@/lib/auth/vendor-session";

export const metadata: Metadata = {
  title: "My Application",
  description: "View and edit your vendor or performance application.",
};

export default async function MyApplicationPage() {
  const session = await getVendorSession();
  if (session) redirect("/my-application/view");

  return (
    <Section>
      <SectionHeading>My Application</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        Enter your email to view and edit your submitted vendor or performance
        application.
      </p>
      <div className="mx-auto mt-8 max-w-md">
        <VerifyEmailForm />
      </div>
    </Section>
  );
}
