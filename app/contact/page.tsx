import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Taste of Asia NC team.",
};

export default function ContactPage() {
  return (
    <Section>
      <SectionHeading>Contact Us</SectionHeading>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
        Have a question about attending, vending, performing, or sponsoring?
        Send us a message and we&apos;ll get back to you.
      </p>
      <div className="mx-auto mt-10 max-w-2xl rounded-lg border bg-white p-8">
        <p className="text-center text-muted-foreground">
          Contact form coming soon.
        </p>
      </div>
    </Section>
  );
}
