import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";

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
      <div className="mx-auto mt-10 max-w-2xl rounded-lg border bg-white p-8">
        <p className="text-center text-muted-foreground">
          Performance registration form coming soon.
        </p>
      </div>
    </Section>
  );
}
