"use client";

import { useEffect, useRef, useState } from "react";
import { BoothMap } from "./booth-map";
import { BoothList } from "./booth-list";
import { BOOTHS } from "@/lib/booth-map/geometry";
import type { PublicBooth } from "@/lib/booth-map/present";
import {
  ZONES_BY_CATEGORY,
  categoryForBoothType,
  requiredCellCount,
  validateSelection,
} from "@/lib/booth-map/rules";

export function BoothPicker({
  boothType,
  booths,
  defaultSelected = [],
  ownedCodes = [],
  enforceRules = true,
  error,
}: {
  boothType: string;
  booths: PublicBooth[];
  defaultSelected?: string[];
  /** Booths already held by this application, so they stay clickable and can
   *  be deselected even though their live status is "requested"/"confirmed". */
  ownedCodes?: string[];
  /** When false (admin), skip zone/count validation and let every booth be
   *  clicked — an admin override. */
  enforceRules?: boolean;
  error?: string;
}) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>(defaultSelected);
  const [hovered, setHovered] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const category = categoryForBoothType(boothType);
  const zones = category ? ZONES_BY_CATEGORY[category] : [];
  const required = category ? requiredCellCount(boothType) : 0;

  // The application's own booths read back as "requested"/"confirmed", which the
  // "pick" map treats as unclickable. Present them as available so the vendor
  // can toggle their existing choice.
  const owned = new Set(ownedCodes);
  const mapBooths =
    owned.size === 0
      ? booths
      : booths.map((b) =>
          owned.has(b.code) ? { ...b, status: "available" as const } : b
        );

  const prevBoothType = useRef(boothType);

  // Changing booth type changes which zones are legal, so a previous pick may
  // no longer be valid. Compare against the previous VALUE rather than tracking
  // "first run": that skips the mount pass (which would otherwise wipe a
  // deep-linked selection) and any repeated effect invocation, while still
  // clearing on a genuine change.
  useEffect(() => {
    if (prevBoothType.current === boothType) return;
    prevBoothType.current = boothType;
    setSelectedCodes([]);
    setMessage("");
  }, [boothType]);

  function toggle(code: string) {
    setMessage("");
    setSelectedCodes((current) => {
      if (current.includes(code)) return current.filter((c) => c !== code);
      // Admin override: no zone/count rules, add freely.
      if (!enforceRules) return [...current, code];
      const next = [...current, code];
      if (next.length > required) return [code]; // start over from the new pick
      if (next.length === required) {
        const check = validateSelection(boothType, next, BOOTHS);
        if (!check.ok) {
          setMessage(check.error);
          return [code];
        }
      }
      return next;
    });
  }

  // Vendors must pick a booth type first; admins override without one.
  if (!category && enforceRules) {
    return (
      <p className="text-sm text-muted-foreground">
        Choose a booth type above to pick your booth location.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <input type="hidden" name="booth_codes" value={selectedCodes.join(",")} />

      <p className="text-sm text-muted-foreground">
        {!enforceRules
          ? "Click any booths to assign them to this vendor. Admin overrides ignore zone and count rules."
          : `${
              required === 1
                ? `Select 1 booth in zone ${zones.join(" or ")}.`
                : `Select 2 booths that sit next to each other in the same row, in zone ${zones.join(", ")}.`
            } This is a request, not a reservation — we confirm your booth when we accept your application. You may leave this blank.`}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium">
          Selected: {selectedCodes.length ? selectedCodes.join(" + ") : "none"}
        </span>
        {selectedCodes.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedCodes([])}
            className="rounded-md border px-3 py-1 text-sm"
          >
            Clear
          </button>
        )}
      </div>

      {(message || error) && (
        <p className="text-sm text-brand-red">{message || error}</p>
      )}

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <BoothMap
          booths={mapBooths}
          selected={selectedCodes}
          mode={enforceRules ? "pick" : "assign"}
          selectableZones={enforceRules ? zones : null}
          hovered={hovered}
          onHover={setHovered}
          onSelect={toggle}
        />
        <BoothList
          booths={mapBooths}
          hovered={hovered}
          onHover={setHovered}
          selected={selectedCodes}
        />
      </div>
    </div>
  );
}
