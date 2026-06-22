import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Support Taste of Asia NC and connect your business with a diverse, family-friendly audience.",
};

export default function SponsorsPage() {
  return (
    <Section>
      <SectionHeading>Sponsors</SectionHeading>
      <div className="glass mx-auto mt-10 max-w-3xl space-y-6 rounded-2xl p-8 text-center text-brand-ink/80">
        <p className="text-lg">
          Support Taste of Asia NC and connect your business or organization with
          a large, diverse, family-friendly audience.
        </p>
        <p>
          Interested in sponsoring? Contact us to learn about sponsorship levels
          and benefits.
        </p>
        <Link
          href="/contact"
          className={cn(buttonVariants(), "bg-brand-gold text-brand-ink hover:bg-brand-gold/90")}
        >
          Contact Us About Sponsorship
        </Link>
      </div>
    </Section>
  );
}
