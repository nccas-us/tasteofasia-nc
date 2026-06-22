import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Volunteer",
  description: "Volunteer at Taste of Asia NC and help make the event a success.",
};

export default function VolunteerPage() {
  return (
    <Section>
      <SectionHeading>Volunteer</SectionHeading>
      <div className="glass mx-auto mt-10 max-w-3xl space-y-6 rounded-2xl p-8 text-center text-brand-ink/80">
        <p className="text-lg">
          Help make Taste of Asia NC a success! We&apos;re looking for volunteers
          to assist with setup, event operations, and tear-down.
        </p>
        <p>
          Interested in volunteering? Contact us and let us know how you&apos;d
          like to help.
        </p>
        <Link
          href="/contact"
          className={cn(buttonVariants(), "bg-brand-green text-white hover:bg-brand-green/90")}
        >
          Contact Us to Volunteer
        </Link>
      </div>
    </Section>
  );
}
