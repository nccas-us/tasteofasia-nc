import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { PerformanceForm } from "@/components/forms/performance-form";

export const metadata: Metadata = {
  title: "Performance Group Registration",
  description: "Register your performance group for Taste of Asia NC.",
};

export default function PerformanceRegistrationPage() {
  return (
    <Section>
      <SectionHeading>Performance Group Registration</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        Fill out the form below to register your performance group. We will
        review your application and follow up by email.
      </p>
      <div className="mt-10">
        <PerformanceForm />
      </div>
    </Section>
  );
}
