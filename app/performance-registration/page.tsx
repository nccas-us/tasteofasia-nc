import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { PerformanceForm } from "@/components/forms/performance-form";

export const metadata: Metadata = {
  title: "Performance Registration",
  description: "Register your performance group for Taste of Asia NC.",
};

export default function PerformanceRegistrationPage() {
  return (
    <Section>
      <SectionHeading>Performance Registration</SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        Join us in celebrating the rich cultures and traditions of Asia through
        music, dance, martial arts, cultural demonstrations, and other live
        performances. We welcome a wide variety of performances that highlight
        the beauty and diversity of Asian heritage.
      </p>

      <div className="glass mx-auto mt-6 max-w-2xl space-y-2 rounded-2xl p-6 text-sm">
        <p>
          <span className="font-semibold text-brand-ink">Date:</span>{" "}
          10/3/2026 · 11:00am–5:30pm
        </p>
        <p>
          <span className="font-semibold text-brand-ink">Location:</span>{" "}
          Moore Square, Downtown Raleigh
        </p>
        <p>
          <span className="font-semibold text-brand-ink">
            Application Deadline:
          </span>{" "}
          8/30/2026
        </p>
        <p className="pt-2 text-muted-foreground">
          Due to venue setup and scheduling limitations, there will be no
          on-site rehearsal before the performance. To help groups prepare in
          advance, the stage dimensions are{" "}
          <span className="font-semibold text-brand-ink">
            29.5 ft wide × 23 ft deep
          </span>
          . Please plan your routines accordingly.
        </p>
      </div>

      <div className="mt-10">
        <PerformanceForm />
      </div>
    </Section>
  );
}
