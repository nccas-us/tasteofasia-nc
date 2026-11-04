import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bus, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Parking Map",
  description: `Parking near Moore Square for ${SITE.name}.`,
};

// Parking lots on the map (public/images/parking-map-v12.png), in the order
// of their numbered badges.
const PARKING_LOTS = [
  "Blount Morgan Public Parking",
  "Wilmington Street Station Parking",
  "Power Parking - Hargett Lot",
  "Moore Square Lot",
  "319 E Martin St Parking",
  "Moore Square Parking Deck",
  "313 S Wilmington St Parking",
  "McLaurin Parking",
];

export default function ParkingMapPage() {
  return (
    <Section>
      <SectionHeading>2026 Parking Map · Raleigh</SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center font-medium text-brand-red">2026 festival archive. Parking information for the May 2027 festival at Downtown Cary Park will be announced.</p>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        Public parking around Moore Square, Downtown Raleigh. Each red{" "}
        <span className="font-semibold text-brand-red">P</span> marker is numbered to match the list below.
      </p>
      <div className="mt-6 text-center">
        <a
          href="/parking-map.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
        >
          <Download className="h-4 w-4" />
          Download Parking Map (PDF)
        </a>
      </div>

      <div className="glass mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl p-2">
        <a href="/images/parking-map-v12.png" target="_blank" rel="noopener noreferrer">
          <Image
            src="/images/parking-map-v12.png"
            alt="Street map of downtown Raleigh around Moore Square, showing the festival booth layout, nearby public parking lots and decks, and the GoRaleigh Station bus stop."
            width={823}
            height={721}
            priority
            className="h-auto w-full rounded-xl"
          />
        </a>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Tap the map to open it full size.
      </p>

      <div className="glass mx-auto mt-8 max-w-4xl rounded-2xl p-6 text-brand-ink/80">
        <h3 className="text-lg font-semibold text-brand-ink">Nearby parking</h3>
        <ol className="mt-3 grid gap-2 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
          {PARKING_LOTS.map((lot, i) => (
            <li key={lot} className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#141A55] text-xs font-bold text-white">
                {i + 1}
              </span>
              {lot}
            </li>
          ))}
        </ol>
        <p className="mt-4 flex items-center gap-2">
          <Bus className="h-6 w-6 shrink-0 rounded bg-[#1565C0] p-1 text-white" />
          Taking the bus? GoRaleigh Station is marked on the map, a short walk
          from Moore Square.
        </p>
        <p className="mt-4 text-sm">
          The festival is inside Moore Square, bounded by E Hargett St and E Martin St. See the{" "}
          <Link href="/booth-map" className="font-medium text-brand-red underline">
            Booth Map
          </Link>{" "}
          for the layout inside the square.
        </p>
      </div>
    </Section>
  );
}
