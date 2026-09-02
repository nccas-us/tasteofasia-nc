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
  error,
}: {
  boothType: string;
  booths: PublicBooth[];
  defaultSelected?: string[];
  error?: string;
}) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>(defaultSelected);
  const [hovered, setHovered] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const category = categoryForBoothType(boothType);
  const zones = category ? ZONES_BY_CATEGORY[category] : [];
  const required = category ? requiredCellCount(boothType) : 0;

  const firstRun = useRef(true);

  // Changing booth type changes which zones are valid, so a previous pick may
  // no longer be legal. Clearing is the honest response.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    setSelectedCodes([]);
    setMessage("");
  }, [boothType]);

  function toggle(code: string) {
    setMessage("");
    setSelectedCodes((current) => {
      if (current.includes(code)) return current.filter((c) => c !== code);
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

  if (!category) {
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
        {required === 1
          ? `Select 1 booth in zone ${zones.join(" or ")}.`
          : `Select 2 booths that sit next to each other in the same row, in zone ${zones.join(", ")}.`}{" "}
        This is a request, not a reservation — we confirm your booth when we
        accept your application. You may leave this blank.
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
          booths={booths}
          selected={selectedCodes}
          mode="pick"
          selectableZones={zones}
          hovered={hovered}
          onHover={setHovered}
          onSelect={toggle}
        />
        <BoothList
          booths={booths}
          hovered={hovered}
          onHover={setHovered}
          selected={selectedCodes}
        />
      </div>
    </div>
  );
}
