"use client";

import Link from "next/link";
import { BOOTHS_LOOKUP } from "./booth-lookup";
import type { PublicBooth } from "@/lib/booth-map/present";
import { CATEGORY_LABELS } from "@/lib/booth-map/rules";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<string, string> = {
  available: "Available",
  requested: "Requested — pending review",
  confirmed: "Taken",
  blocked: "Unavailable",
};

export function BoothDetail({
  code,
  booth,
  onClose,
}: {
  code: string;
  booth: PublicBooth | undefined;
  onClose: () => void;
}) {
  const geo = BOOTHS_LOOKUP[code];
  if (!geo) return null;
  const status = booth?.status ?? "available";

  return (
    <div className="rounded-2xl border border-brand-gold/40 bg-brand-cream/40 p-4">
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-bold text-brand-red">Booth {code}</h3>
        <button
          type="button"
          onClick={onClose}
          className="text-sm text-muted-foreground hover:text-brand-ink"
          aria-label="Close booth details"
        >
          ✕
        </button>
      </div>
      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Zone</dt>
          <dd>{geo.zone}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Type</dt>
          <dd>{CATEGORY_LABELS[geo.category]}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Status</dt>
          <dd>{STATUS_LABEL[status] ?? "Available"}</dd>
        </div>
        {booth?.vendorName && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Vendor</dt>
            <dd className="font-medium">{booth.vendorName}</dd>
          </div>
        )}
      </dl>
      {status === "available" && (
        <Link
          href={`/vendor-registration?booth=${encodeURIComponent(code)}`}
          className={cn(
            buttonVariants(),
            "mt-4 w-full bg-brand-red hover:bg-brand-red/90"
          )}
        >
          Apply for this booth
        </Link>
      )}
    </div>
  );
}
