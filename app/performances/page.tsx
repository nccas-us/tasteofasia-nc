import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Performances",
  description:
    "Learn about performance opportunities at Taste of Asia NC and register your performance.",
};

export default function PerformancesPage() {
  return (
    <Section>
      <SectionHeading>Performances</SectionHeading>
      <div className="mx-auto mt-10 max-w-3xl space-y-6 text-brand-ink/80">
        <p className="text-lg">
          We welcome cultural performances, dance groups, music groups, martial
          arts demonstrations, youth performances, and other family-friendly
          programs.
        </p>
        <p>
          Interested in performing? Register your performance and our team will
          review your application.
        </p>
        <Link
          href="/performance-registration"
          className={cn(buttonVariants(), "bg-brand-red hover:bg-brand-red/90")}
        >
          Register Your Performance
        </Link>
      </div>
    </Section>
  );
}
