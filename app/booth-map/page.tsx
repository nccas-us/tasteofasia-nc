import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/site/section";
import { BoothMapBrowser } from "@/components/booth-map/booth-map-browser";
import { getBoothMap } from "@/lib/actions/booth";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Booth Map",
  description:
    "See the Taste of Asia NC booth layout at Moore Square and which booths are still available.",
};

// Availability changes as vendors apply, so never serve this statically.
export const dynamic = "force-dynamic";

export default async function BoothMapPage() {
  const booths = await getBoothMap();

  return (
    <Section>
      <SectionHeading>Booth Map</SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        Moore Square, October 3 2026. Click any booth to see its details.
        Booths shown in grey are already taken.
      </p>
      <div className="mt-8">
        <BoothMapBrowser booths={booths} />
      </div>
      <div className="mt-8 text-center">
        <Link
          href="/vendor-registration"
          className={cn(buttonVariants(), "bg-brand-red hover:bg-brand-red/90")}
        >
          Apply for a Booth
        </Link>
      </div>
    </Section>
  );
}
