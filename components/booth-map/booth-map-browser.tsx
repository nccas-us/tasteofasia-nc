"use client";

import { useState } from "react";
import { BoothMap } from "./booth-map";
import { BoothList } from "./booth-list";
import { BoothVendorList } from "./booth-vendor-list";
import { BoothDetail } from "./booth-detail";
import { ZONE_COLORS } from "@/lib/booth-map/geometry";
import type { PublicBooth } from "@/lib/booth-map/present";

const LEGEND: Array<[string, string]> = [
  ["A", "Food Booth"],
  ["B", "Food Booth"],
  ["C", "Bazaar / Merchandise / Exhibitor"],
  ["D", "Bazaar / Merchandise / Exhibitor"],
  ["E", "Bazaar / Merchandise / Exhibitor"],
  ["F", "Food Truck"],
];

export function BoothMapBrowser({
  booths,
  mode = "browse",
  renderPanel,
}: {
  booths: PublicBooth[];
  mode?: "browse" | "admin";
  /** Lets the admin page swap in its own controls for the clicked booth.
   *  When omitted, the read-only detail panel is shown. */
  renderPanel?: (
    code: string,
    booth: PublicBooth | undefined,
    close: () => void
  ) => React.ReactNode;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeCode, setActiveCode] = useState<string | null>(null);

  const activeBooth = activeCode
    ? booths.find((b) => b.code === activeCode)
    : undefined;
  const close = () => setActiveCode(null);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <BoothMap
          booths={booths}
          mode={mode}
          selected={activeCode ? [activeCode] : []}
          hovered={hovered}
          onHover={setHovered}
          onSelect={(code) =>
            setActiveCode((current) => (current === code ? null : code))
          }
        />
        <div className="space-y-3">
          {activeCode &&
            (renderPanel ? (
              renderPanel(activeCode, activeBooth, close)
            ) : (
              <BoothDetail code={activeCode} booth={activeBooth} onClose={close} />
            ))}
          <h3 className="font-semibold text-brand-ink">Confirmed Vendors</h3>
          <BoothVendorList
            booths={booths}
            hovered={hovered}
            onHover={setHovered}
            onSelect={(code) =>
              setActiveCode((current) => (current === code ? null : code))
            }
          />
          <h3 className="font-semibold text-brand-ink">All Booths</h3>
          <BoothList
            booths={booths}
            hovered={hovered}
            onHover={setHovered}
            selected={activeCode ? [activeCode] : []}
            onSelect={(code) =>
              setActiveCode((current) => (current === code ? null : code))
            }
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm">
        {LEGEND.map(([zone, label]) => (
          <span key={zone} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ backgroundColor: ZONE_COLORS[zone as keyof typeof ZONE_COLORS] }}
              aria-hidden="true"
            />
            Zone {zone} — {label}
          </span>
        ))}
      </div>
    </div>
  );
}
