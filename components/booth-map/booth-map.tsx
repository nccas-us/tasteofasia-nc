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

// Service booths are drawn as a white square with a sign instead of their
// zone colour and code.
type ServiceKind = "first_aid" | "info" | "check_in" | "performer_check_in";
const SERVICE_BOOTHS: Record<string, ServiceKind> = {
  B8: "info",
  B10: "check_in",
  B12: "check_in",
  B15: "first_aid",
  E1: "performer_check_in",
};
const SERVICE_LABELS: Record<ServiceKind, string> = {
  first_aid: "First Aid",
  info: "Information Center",
  check_in: "Vendor/Guest Check-in",
  performer_check_in: "Performance Check-in",
};
// Booths whose vendors need electricity; they get a lightning-bolt badge.
const POWER_BOOTHS = new Set([
  "A7", "A9", "A11", "A17", "A19", "A25", "A27", "A29", "B9", "B19",
]);

const FIRST_AID_RED = "#D32F2F";
const INFO_BLUE = "#1565C0";
const CHECK_IN_GREEN = "#2E7D32";
const PERFORMER_ORANGE = "#E65100";
const SERVICE_COLORS: Record<ServiceKind, string> = {
  first_aid: FIRST_AID_RED,
  info: INFO_BLUE,
  check_in: CHECK_IN_GREEN,
  performer_check_in: PERFORMER_ORANGE,
};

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

            // Loading zone: deep blue bar with a gold border and a bold,
            // letter-spaced white label so it reads clearly over the map.
            if (m.kind === "loading") {
              return (
                <g key={i} transform={`rotate(${m.rotation}, ${cx}, ${cy})`}>
                  <rect
                    x={m.x}
                    y={m.y}
                    width={m.w}
                    height={m.h}
                    rx={3}
                    fill="#0D47A1"
                    stroke="#F9A825"
                    strokeWidth={1.5}
                  />
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{
                      fontFamily: "var(--font-inter, 'Segoe UI'), Arial, sans-serif",
                    }}
                    fontSize="10.5"
                    fontWeight="800"
                    letterSpacing="0.6"
                    fill="#ffffff"
                    textRendering="geometricPrecision"
                  >
                    {m.label?.toUpperCase()}
                  </text>
                </g>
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

          const service: ServiceKind | undefined = SERVICE_BOOTHS[g.code];
          let fill = service ? "#ffffff" : ZONE_COLORS[g.zone];
          let fillOpacity = 1;
          if (isSelected) fill = "#F9A825";
          // Booth selection has closed, so confirmed booths keep their zone
          // colour; only blocked booths are darkened.
          else if (status === "blocked") fill = "#1F2937";
          else if (status === "requested") fillOpacity = 0.35;
          if (outOfZone) fillOpacity = 0.15;

          const label =
            `Booth ${g.code}, ${service ? SERVICE_LABELS[service] : CATEGORY_LABELS[g.category]}, ` +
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
                      : "unavailable") +
            (POWER_BOOTHS.has(g.code) ? ", needs power" : "");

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
                stroke={
                  isSelected || hovered === g.code
                    ? "#1F2937"
                    : service
                      ? SERVICE_COLORS[service]
                      : "#ffffff"
                }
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
              {service === "first_aid" ? (
                <FirstAidCross cx={cx} cy={cy} size={Math.min(g.w, g.h) * 0.7} />
              ) : service === "info" ? (
                <InfoSign cx={cx} cy={cy} size={Math.min(g.w, g.h) * 0.75} />
              ) : service === "check_in" ? (
                <CheckInSign cx={cx} cy={cy} size={Math.min(g.w, g.h) * 0.75} />
              ) : service === "performer_check_in" ? (
                <PerformerSign cx={cx} cy={cy} size={Math.min(g.w, g.h) * 0.75} />
              ) : (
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
              )}
              {POWER_BOOTHS.has(g.code) && (
                <PowerBadge cx={g.x + g.w} cy={g.y} r={4.2} />
              )}
            </g>
          );
        })}

        {/* Legend, sized so it covers the painted walkway without spilling
            over the Stage or Restroom. The long Bazaar label wraps below its
            swatches. */}
        <g aria-hidden="true" style={{ pointerEvents: "none" }}>
          <rect
            x={610}
            y={545}
            width={132}
            height={252}
            rx={6}
            fill="#ffffff"
            fillOpacity={0.92}
            stroke="#1F2937"
            strokeWidth={0.6}
          />
          <text x={618} y={561} fontSize={11} fontWeight="bold" fill="#1F2937">
            Legend
          </text>

          {/* Food Booth */}
          <rect x={618} y={571} width={12} height={12} fill="#d80073" />
          <rect x={634} y={571} width={12} height={12} fill="#1ba1e2" />
          <text x={652} y={577} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Food Booth
          </text>

          {/* Bazaar / Merchandise / Exhibitor — label wrapped below the swatches */}
          <rect x={618} y={591} width={12} height={12} fill="#6a00ff" />
          <rect x={634} y={591} width={12} height={12} fill="#FF9933" />
          <rect x={650} y={591} width={12} height={12} fill="#60a917" />
          <text x={618} y={615} fontSize={8} fill="#1F2937">
            Bazaar / Merchandise /
          </text>
          <text x={618} y={625} fontSize={8} fill="#1F2937">
            Exhibitor
          </text>

          {/* Food Truck */}
          <rect x={618} y={636} width={16} height={10} fill="#a20025" />
          <text x={640} y={641} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Food Truck
          </text>

          {/* Stage */}
          <rect x={618} y={654} width={16} height={10} fill="#e3c800" />
          <text x={640} y={659} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Stage
          </text>

          {/* Loading zone */}
          <rect x={618} y={672} width={16} height={10} fill="#1565C0" />
          <text x={640} y={677} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Loading Zone
          </text>

          {/* Power outlet */}
          <circle cx={624} cy={695} r={5} fill="#FF0000" />
          <text x={636} y={695} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Power outlet
          </text>

          {/* First aid */}
          <rect
            x={619}
            y={707}
            width={10}
            height={10}
            fill="#ffffff"
            stroke={FIRST_AID_RED}
            strokeWidth={0.8}
          />
          <FirstAidCross cx={624} cy={712} size={7} />
          <text x={636} y={712} dominantBaseline="central" fontSize={10} fill="#1F2937">
            First Aid
          </text>

          {/* Information center */}
          <rect
            x={619}
            y={724}
            width={10}
            height={10}
            fill="#ffffff"
            stroke={INFO_BLUE}
            strokeWidth={0.8}
          />
          <InfoSign cx={624} cy={729} size={8} />
          <text x={636} y={729} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Information
          </text>

          {/* Vendor/guest check-in */}
          <rect
            x={619}
            y={741}
            width={10}
            height={10}
            fill="#ffffff"
            stroke={CHECK_IN_GREEN}
            strokeWidth={0.8}
          />
          <CheckInSign cx={624} cy={746} size={8} />
          <text x={636} y={746} dominantBaseline="central" fontSize={9} fill="#1F2937">
            Vendor/Guest Check-in
          </text>

          {/* Performance check-in */}
          <rect
            x={619}
            y={758}
            width={10}
            height={10}
            fill="#ffffff"
            stroke={PERFORMER_ORANGE}
            strokeWidth={0.8}
          />
          <PerformerSign cx={624} cy={763} size={8} />
          <text x={636} y={763} dominantBaseline="central" fontSize={9} fill="#1F2937">
            Performer Check-in
          </text>

          {/* Needs power */}
          <PowerBadge cx={624} cy={780} r={5} />
          <text x={636} y={780} dominantBaseline="central" fontSize={10} fill="#1F2937">
            Needs power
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

/** A red "plus" cross centred on (cx, cy), `size` units across. */
function FirstAidCross({ cx, cy, size }: { cx: number; cy: number; size: number }) {
  const bar = size / 3;
  return (
    <g fill={FIRST_AID_RED} style={{ pointerEvents: "none" }}>
      <rect x={cx - bar / 2} y={cy - size / 2} width={bar} height={size} />
      <rect x={cx - size / 2} y={cy - bar / 2} width={size} height={bar} />
    </g>
  );
}

/** The standard information sign: a white "i" on a blue circle, `size` across. */
function InfoSign({ cx, cy, size }: { cx: number; cy: number; size: number }) {
  const r = size / 2;
  const stem = size * 0.16;
  return (
    <g style={{ pointerEvents: "none" }}>
      <circle cx={cx} cy={cy} r={r} fill={INFO_BLUE} />
      <circle cx={cx} cy={cy - r * 0.5} r={stem * 0.6} fill="#ffffff" />
      <rect
        x={cx - stem / 2}
        y={cy - r * 0.2}
        width={stem}
        height={r * 0.85}
        rx={stem * 0.2}
        fill="#ffffff"
      />
    </g>
  );
}

/** A check-in sign: a white checkmark on a green circle, `size` across. */
function CheckInSign({ cx, cy, size }: { cx: number; cy: number; size: number }) {
  const r = size / 2;
  return (
    <g style={{ pointerEvents: "none" }}>
      <circle cx={cx} cy={cy} r={r} fill={CHECK_IN_GREEN} />
      <polyline
        points={`${cx - r * 0.5},${cy + r * 0.02} ${cx - r * 0.12},${cy + r * 0.4} ${cx + r * 0.52},${cy - r * 0.38}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={size * 0.14}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A performer sign: a white five-point star on an orange circle, `size` across. */
function PerformerSign({ cx, cy, size }: { cx: number; cy: number; size: number }) {
  const r = size / 2;
  const outer = r * 0.72;
  const inner = outer * 0.42;
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    // Nudged down slightly so the star looks optically centred.
    return `${cx + radius * Math.cos(angle)},${cy + r * 0.05 + radius * Math.sin(angle)}`;
  }).join(" ");
  return (
    <g style={{ pointerEvents: "none" }}>
      <circle cx={cx} cy={cy} r={r} fill={PERFORMER_ORANGE} />
      <polygon points={points} fill="#ffffff" />
    </g>
  );
}

/** A yellow lightning bolt on a dark disc, marking a booth that needs power. */
function PowerBadge({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  // Bolt outline on a unit square centred at the origin, scaled to the badge.
  const bolt = [
    [0.15, -0.8], [-0.45, 0.1], [-0.05, 0.1],
    [-0.2, 0.8], [0.45, -0.15], [0.05, -0.15],
  ];
  const points = bolt.map(([x, y]) => `${cx + x * r},${cy + y * r}`).join(" ");
  return (
    <g style={{ pointerEvents: "none" }}>
      <circle cx={cx} cy={cy} r={r} fill="#1F2937" stroke="#ffffff" strokeWidth={r * 0.18} />
      <polygon points={points} fill="#FFD600" />
    </g>
  );
}
