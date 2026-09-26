import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bus } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Parking Map",
  description: `Parking near Moore Square for ${SITE.name}.`,
};

// Parking lots labeled on the map (public/images/parking-map-v10.png).
const PARKING_LOTS = [
  "Moore Square Parking Deck",
  "Moore Square Lot",
  "Wilmington Street Station Parking",
  "Blount Morgan Public Parking",
  "313 S Wilmington St Parking",
  "Power Parking - Hargett Lot",
  "319 E Martin St Parking",
  "McLaurin Parking",
];

export default function ParkingMapPage() {
  return (
    <Section>
      <SectionHeading>Parking Map</SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        Public parking around Moore Square, Downtown Raleigh. Look for the red{" "}
        <span className="font-semibold text-brand-red">P</span> markers.
      </p>

      <div className="glass mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl p-2">
        <a href="/images/parking-map-v10.png" target="_blank" rel="noopener noreferrer">
          <Image
            src="/images/parking-map-v10.png"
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
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {PARKING_LOTS.map((lot) => (
            <li key={lot} className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-brand-red text-xs font-bold text-white">
                P
              </span>
              {lot}
            </li>
          ))}
        </ul>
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
