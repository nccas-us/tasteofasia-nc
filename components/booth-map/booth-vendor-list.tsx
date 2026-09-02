"use client";

import { BOOTHS, ZONE_COLORS } from "@/lib/booth-map/geometry";
import type { PublicBooth } from "@/lib/booth-map/present";
import { cn } from "@/lib/utils";

/**
 * Lists booths that have a vendor (confirmed / selected), showing each booth
 * code with the vendor's name. Hover/focus syncs with the map highlight.
 */
export function BoothVendorList({
  booths,
  hovered,
  onHover,
  onSelect,
}: {
  booths: PublicBooth[];
  hovered: string | null;
  onHover: (code: string | null) => void;
  onSelect?: (code: string) => void;
}) {
  const byCode = new Map(booths.map((b) => [b.code, b]));
  const taken = BOOTHS.map((g) => ({ g, live: byCode.get(g.code) })).filter(
    ({ live }) => live?.vendorName
  );

  if (taken.length === 0) {
    return (
      <p className="rounded-2xl border border-gray-200 px-3 py-4 text-sm text-muted-foreground">
        No booths have been confirmed yet.
      </p>
    );
  }

  return (
    <ul className="max-h-[300px] divide-y divide-gray-100 overflow-y-auto rounded-2xl border border-gray-200">
      {taken.map(({ g, live }) => (
        <li key={g.code}>
          <button
            type="button"
            onMouseEnter={() => onHover(g.code)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(g.code)}
            onBlur={() => onHover(null)}
            onClick={() => onSelect?.(g.code)}
            className={cn(
              "flex w-full items-center gap-3 px-3 py-2 text-left text-sm",
              hovered === g.code && "bg-brand-cream"
            )}
          >
            <span
              className="inline-block h-3 w-3 shrink-0 rounded-sm"
              style={{ backgroundColor: ZONE_COLORS[g.zone] }}
              aria-hidden="true"
            />
            <span className="w-12 shrink-0 font-medium">{g.code}</span>
            <span className="truncate">{live!.vendorName}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
