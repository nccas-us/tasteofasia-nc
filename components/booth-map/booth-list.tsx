"use client";

import { BOOTHS, ZONE_COLORS } from "@/lib/booth-map/geometry";
import type { PublicBooth } from "@/lib/booth-map/present";
import { cn } from "@/lib/utils";

const STATUS_TEXT: Record<string, string> = {
  available: "Available",
  requested: "Pending",
  // A confirmed booth normally shows its vendor's name. This label is the
  // fallback when the application row was deleted (application_id is
  // `on delete set null`), so the row never renders blank.
  confirmed: "Taken",
  blocked: "Unavailable",
};

export function BoothList({
  booths,
  hovered,
  onHover,
  selected = [],
  onSelect,
  className,
}: {
  booths: PublicBooth[];
  hovered: string | null;
  onHover: (code: string | null) => void;
  selected?: string[];
  onSelect?: (code: string) => void;
  className?: string;
}) {
  const byCode = new Map(booths.map((b) => [b.code, b]));

  return (
    <ul
      className={cn(
        "max-h-[600px] divide-y divide-gray-100 overflow-y-auto rounded-2xl border border-gray-200",
        className
      )}
    >
      {BOOTHS.map((g) => {
        const live = byCode.get(g.code);
        const status = live?.status ?? "available";
        const isSelected = selected.includes(g.code);
        return (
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
                hovered === g.code && "bg-brand-cream",
                isSelected && "bg-brand-gold/20"
              )}
            >
              <span
                className="inline-block h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: ZONE_COLORS[g.zone] }}
                aria-hidden="true"
              />
              <span className="w-12 shrink-0 font-medium">{g.code}</span>
              <span className="truncate text-muted-foreground">
                {live?.vendorName ?? STATUS_TEXT[status] ?? "Available"}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
