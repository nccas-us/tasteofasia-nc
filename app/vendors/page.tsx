import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Learn about vendor opportunities at Taste of Asia NC and apply to reserve your booth.",
};

export default function VendorsPage() {
  return (
    <Section>
      <SectionHeading>Moore Square, Raleigh · Vendors</SectionHeading>
      <p className="mx-auto mt-5 max-w-2xl text-center text-muted-foreground">2026 Raleigh venue information. <Link href="/venues/cary" className="font-semibold text-brand-red underline">Cary NC vendor details are coming soon.</Link></p>
      <div className="mx-auto mt-10 max-w-3xl space-y-6 text-brand-ink/80">
        <p className="text-lg">
          We welcome food vendors, cultural product vendors, nonprofits, and
          community partners. All applications will be reviewed by the organizing
          team. Submission of an application does not guarantee acceptance.
        </p>
        <p>
          Interested in joining us? Submit your application and our team will be
          in touch.
        </p>
        <Link
          href="/vendor-registration"
          className={cn(buttonVariants(), "bg-brand-red hover:bg-brand-red/90")}
        >
          Vendor Application
        </Link>
      </div>
    </Section>
  );
}
