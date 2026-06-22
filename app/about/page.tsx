import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE.name} and our mission.`,
};

export default function AboutPage() {
  return (
    <Section>
      <SectionHeading>About {SITE.name}</SectionHeading>
      <div className="glass mx-auto mt-10 max-w-3xl space-y-6 rounded-2xl p-8 text-brand-ink/80">
        <p className="text-lg">{SITE.description}</p>
        <p>
          Our goal is to celebrate the rich diversity of Asian cultures
          represented in North Carolina — through food, performance, art, and
          community connection.
        </p>
        <p>
          Whether you&apos;re here to eat, perform, volunteer, or simply enjoy a
          day out with family and friends, there&apos;s something for everyone at
          Taste of Asia NC.
        </p>
      </div>
    </Section>
  );
}
