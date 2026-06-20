import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Vendor Registration",
  description: "Apply to become a vendor at Taste of Asia NC.",
};

export default function VendorRegistrationPage() {
  return (
    <Section>
      <SectionHeading>Vendor Application</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        Fill out the form below to apply as a vendor. We will review your
        application and follow up by email.
      </p>
      <div className="mx-auto mt-10 max-w-2xl rounded-lg border bg-white p-8">
        <p className="text-center text-muted-foreground">
          Vendor registration form coming soon.
        </p>
      </div>
    </Section>
  );
}
