"use client";

import { useMemo, useState } from "react";
import {
  BOOTHS,
  LANDMARKS,
  MAP_VIEWBOX,
  BACKGROUND_SRC,
  ZONE_COLORS,
} from "@/lib/booth-map/geometry";
import type { PublicBooth } from "@/lib/booth-map/present";
import { CATEGORY_LABELS } from "@/lib/booth-map/rules";
import { cn } from "@/lib/utils";

// "pick" restricts clicks to available booths in the vendor's zones. "assign"
// (admin) leaves every booth clickable so an admin can override any of them.
export type BoothMapMode = "browse" | "pick" | "admin" | "assign";

export interface BoothMapProps {
  booths: PublicBooth[];
  selected?: string[];
  mode?: BoothMapMode;
  selectableZones?: string[] | null;
  hovered?: string | null;
  onHover?: (code: string | null) => void;
  onSelect?: (code: string) => void;
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 4;

export function BoothMap({
  booths,
  selected = [],
  mode = "browse",
  selectableZones = null,
  hovered = null,
  onHover,
  onSelect,
}: BoothMapProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const statusByCode = useMemo(() => {
    const m = new Map<string, PublicBooth>();
    for (const b of booths) m.set(b.code, b);
    return m;
  }, [booths]);

  const view = {
    w: MAP_VIEWBOX.w / zoom,
    h: MAP_VIEWBOX.h / zoom,
  };
  const viewBox = [
    MAP_VIEWBOX.x + pan.x,
    MAP_VIEWBOX.y + pan.y,
    view.w,
    view.h,
  ].join(" ");

  function clampPan(next: { x: number; y: number }) {
    return {
      x: Math.max(0, Math.min(next.x, MAP_VIEWBOX.w - view.w)),
      y: Math.max(0, Math.min(next.y, MAP_VIEWBOX.h - view.h)),
    };
  }

  function changeZoom(delta: number) {
    const next = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom + delta));
    setZoom(next);
    setPan((p) =>
      clampPan({
        x: Math.min(p.x, MAP_VIEWBOX.w - MAP_VIEWBOX.w / next),
        y: Math.min(p.y, MAP_VIEWBOX.h - MAP_VIEWBOX.h / next),
      })
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => changeZoom(-0.5)}
          disabled={zoom <= ZOOM_MIN}
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-40"
          aria-label="Zoom out"
        >
          –
        </button>
        <button
          type="button"
          onClick={() => changeZoom(0.5)}
          disabled={zoom >= ZOOM_MAX}
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-40"
          aria-label="Zoom in"
        >
          +
        </button>
        <span className="text-xs text-muted-foreground">{zoom.toFixed(1)}x</span>
        {zoom > 1 && (
          <div className="ml-auto flex gap-1">
            {(
              [
                ["←", { x: -40, y: 0 }],
                ["→", { x: 40, y: 0 }],
                ["↑", { x: 0, y: -40 }],
                ["↓", { x: 0, y: 40 }],
              ] as const
            ).map(([label, d]) => (
              <button
                key={label}
                type="button"
                onClick={() => setPan((p) => clampPan({ x: p.x + d.x, y: p.y + d.y }))}
                className="rounded-md border px-2 py-1 text-sm"
                aria-label={`Pan ${label}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <svg
        viewBox={viewBox}
        className="w-full rounded-2xl border border-gray-200 bg-white"
        role="application"
        aria-label="Booth map of Moore Square"
      >
        <defs>
          <pattern
            id="booth-hatch"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="4" height="4" fill="white" fillOpacity="0.55" />
            <line x1="0" y1="0" x2="0" y2="4" stroke="#1F2937" strokeWidth="1.4" />
          </pattern>
          <pattern
            id="booth-blocked-hatch"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="0" x2="5" y2="5" stroke="#ffffff" strokeWidth="1.1" />
            <line x1="5" y1="0" x2="0" y2="5" stroke="#ffffff" strokeWidth="1.1" />
          </pattern>
        </defs>

        <image
          href={BACKGROUND_SRC}
          x={MAP_VIEWBOX.x}
          y={MAP_VIEWBOX.y}
          width={MAP_VIEWBOX.w}
          height={MAP_VIEWBOX.h}
        />

        <g aria-hidden="true" style={{ pointerEvents: "none" }}>
          {LANDMARKS.map((m, i) => {
            const cx = m.x + m.w / 2;
            const cy = m.y + m.h / 2;

            if (m.kind === "power") {
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={m.w / 2}
                  fill="#FF0000"
                  fillOpacity="0.85"
                />
              );
            }

            // Restroom is a label only — the building itself is in the
            // background image, so we don't draw a box over it.
            if (m.kind === "restroom") {
              return (
                <text
                  key={i}
                  x={cx}
                  y={cy}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12"
                  fontWeight="bold"
                  fill="#1F2937"
                >
                  {m.label}
                </text>
              );
            }

            // Stage: yellow rectangle with its label centered on top.
            return (
              <g key={i}>
                <rect
                  x={m.x}
                  y={m.y}
                  width={m.w}
                  height={m.h}
                  fill="#e3c800"
                  transform={`rotate(${m.rotation}, ${cx}, ${cy})`}
                />
                {m.label && (
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="16"
                    fontWeight="bold"
                    fill="#1F2937"
                  >
                    {m.label}
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {BOOTHS.map((g) => {
          const live = statusByCode.get(g.code);
          const status = live?.status ?? "available";
          const isSelected = selected.includes(g.code);
          // Only the form picker restricts which booths may be clicked. On the
          // public and admin maps every booth is live, because there is no
          // vendor booth type to dim against.
          const outOfZone =
            mode === "pick" &&
            selectableZones !== null &&
            !selectableZones.includes(g.zone);
          const clickable =
            mode === "pick" ? !outOfZone && status === "available" : true;
          const cx = g.x + g.w / 2;
          const cy = g.y + g.h / 2;

          let fill = ZONE_COLORS[g.zone];
          let fillOpacity = 1;
          if (isSelected) fill = "#F9A825";
          else if (status === "confirmed" || status === "blocked") fill = "#1F2937";
          else if (status === "requested") fillOpacity = 0.35;
          if (outOfZone) fillOpacity = 0.15;

          const label =
            `Booth ${g.code}, ${CATEGORY_LABELS[g.category]}, ` +
            (isSelected
              ? "selected"
              : outOfZone
                ? "not available for your booth type"
                : status === "available"
                  ? "available"
                  : status === "requested"
                    ? "requested"
                    : status === "confirmed"
                      ? `taken by ${live?.vendorName ?? "a vendor"}`
                      : "unavailable");

          return (
            <g
              key={g.code}
              transform={`rotate(${g.rotation}, ${cx}, ${cy})`}
              style={{ pointerEvents: outOfZone ? "none" : "auto" }}
            >
              <rect
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                fill={fill}
                fillOpacity={fillOpacity}
                stroke={isSelected ? "#1F2937" : hovered === g.code ? "#1F2937" : "#ffffff"}
                strokeWidth={isSelected ? 2.4 : hovered === g.code ? 1.8 : 0.6}
                className={cn(clickable && "cursor-pointer")}
                tabIndex={outOfZone ? -1 : 0}
                role={clickable ? "button" : "img"}
                aria-label={label}
                onMouseEnter={() => onHover?.(g.code)}
                onMouseLeave={() => onHover?.(null)}
                onFocus={() => onHover?.(g.code)}
                onBlur={() => onHover?.(null)}
                onClick={() => clickable && onSelect?.(g.code)}
                onKeyDown={(e) => {
                  if (clickable && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    onSelect?.(g.code);
                  }
                }}
              />
              {status === "requested" && !isSelected && (
                <rect
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  fill="url(#booth-hatch)"
                  style={{ pointerEvents: "none" }}
                />
              )}
              {status === "blocked" && !isSelected && (
                <rect
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  fill="url(#booth-blocked-hatch)"
                  style={{ pointerEvents: "none" }}
                />
              )}
              <text
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="7"
                fill="#ffffff"
                style={{ pointerEvents: "none", userSelect: "none" }}
              >
                {g.code}
              </text>
            </g>
          );
        })}

        {/* Legend, narrow so it covers the painted walkway without spilling
            over the Stage or Restroom. The long Bazaar label wraps below its
            swatches. */}
        <g aria-hidden="true" style={{ pointerEvents: "none" }}>
          <rect
            x={622}
            y={570}
            width={120}
            height={148}
            rx={6}
            fill="#ffffff"
            fillOpacity={0.92}
            stroke="#1F2937"
            strokeWidth={0.6}
          />
          <text x={630} y={586} fontSize={11} fontWeight="bold" fill="#1F2937">
            Legend
          </text>

          {/* Food Booth */}
          <rect x={630} y={596} width={12} height={12} fill="#d80073" />
          <rect x={646} y={596} width={12} height={12} fill="#1ba1e2" />
          <text x={664} y={602} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Food Booth
          </text>

          {/* Bazaar / Merchandise / Exhibitor — label wrapped below the swatches */}
          <rect x={630} y={616} width={12} height={12} fill="#6a00ff" />
          <rect x={646} y={616} width={12} height={12} fill="#FF9933" />
          <rect x={662} y={616} width={12} height={12} fill="#60a917" />
          <text x={630} y={640} fontSize={8} fill="#1F2937">
            Bazaar / Merchandise /
          </text>
          <text x={630} y={650} fontSize={8} fill="#1F2937">
            Exhibitor
          </text>

          {/* Food Truck */}
          <rect x={630} y={661} width={16} height={10} fill="#a20025" />
          <text x={652} y={666} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Food Truck
          </text>

          {/* Stage */}
          <rect x={630} y={679} width={16} height={10} fill="#e3c800" />
          <text x={652} y={684} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Stage
          </text>

          {/* Power outlet */}
          <circle cx={636} cy={702} r={5} fill="#FF0000" />
          <text x={648} y={702} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Power outlet
          </text>
        </g>

        {/* Hover tooltip: the vendor name of a taken booth. */}
        {(() => {
          if (!hovered) return null;
          const geo = BOOTHS.find((b) => b.code === hovered);
          const name = statusByCode.get(hovered)?.vendorName;
          if (!geo || !name) return null;
          const cx = geo.x + geo.w / 2;
          const fs = 9;
          const w = Math.max(30, name.length * fs * 0.55 + 8);
          const h = fs + 7;
          const tx = Math.max(
            MAP_VIEWBOX.x + 2,
            Math.min(cx - w / 2, MAP_VIEWBOX.x + MAP_VIEWBOX.w - w - 2)
          );
          const ty = geo.y - h - 4;
          return (
            <g style={{ pointerEvents: "none" }}>
              <rect x={tx} y={ty} width={w} height={h} rx={3} fill="#1F2937" />
              <text
                x={tx + w / 2}
                y={ty + h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={fs}
                fill="#ffffff"
              >
                {name}
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
}
