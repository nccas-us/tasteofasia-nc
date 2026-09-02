// Shared booth selection rules. Runs in the browser for immediate feedback and
// again inside the Server Action, so a hand-crafted POST cannot claim a booth
// in the wrong zone.
//
// This module imports nothing on purpose: that keeps it directly runnable
// under `node --test --experimental-strip-types`.

export type Zone = "A" | "B" | "C" | "D" | "E" | "F";
export type BoothCategory = "food" | "bazaar" | "food_truck";
export type BoothStatus = "available" | "requested" | "confirmed" | "blocked";

export interface SelectableBooth {
  code: string;
  zone: string;
  adjacent: string[];
}

export const ZONES_BY_CATEGORY: Record<BoothCategory, Zone[]> = {
  food: ["A", "B"],
  bazaar: ["C", "D", "E"],
  food_truck: ["F"],
};

export const CATEGORY_LABELS: Record<BoothCategory, string> = {
  food: "Food Booth",
  bazaar: "Bazaar / Merchandise / Exhibitor",
  food_truck: "Food Truck",
};

export function categoryForBoothType(boothType: string): BoothCategory | null {
  if (boothType.startsWith("Food Vendor Booth")) return "food";
  if (boothType.startsWith("Bazaar/Merchandise/Exhibitor Booth")) return "bazaar";
  if (boothType.startsWith("Food Truck")) return "food_truck";
  return null;
}

export function requiredCellCount(boothType: string): number {
  // Zone F cells are drawn as full 10x20 truck slots, so a truck never needs
  // a pair however large it is. Only food and bazaar 10x20 booths span two.
  if (categoryForBoothType(boothType) === "food_truck") return 1;
  return boothType.includes("10' x 20'") ? 2 : 1;
}

/**
 * Splits a desired booth selection against what an application currently holds,
 * so a reassignment only touches what actually changed. Order-independent and
 * dedupes the target. Pure so it can be unit-tested without a database.
 */
export function diffSelection(
  current: string[],
  target: string[]
): { toRelease: string[]; toAdd: string[]; unchanged: string[] } {
  const cur = new Set(current);
  const seen = new Set<string>();
  const toAdd: string[] = [];
  const unchanged: string[] = [];
  for (const code of target) {
    if (seen.has(code)) continue;
    seen.add(code);
    (cur.has(code) ? unchanged : toAdd).push(code);
  }
  const toRelease = current.filter((code) => !seen.has(code));
  return { toRelease, toAdd, unchanged };
}

export function validateSelection(
  boothType: string,
  codes: string[],
  booths: SelectableBooth[]
): { ok: true } | { ok: false; error: string } {
  if (codes.length === 0) return { ok: true }; // choosing a booth is optional

  const category = categoryForBoothType(boothType);
  if (!category) {
    return { ok: false, error: "Select a booth type before choosing a location." };
  }

  if (new Set(codes).size !== codes.length) {
    return { ok: false, error: "You have selected the same booth twice." };
  }

  const required = requiredCellCount(boothType);
  if (codes.length !== required) {
    return {
      ok: false,
      error:
        required === 1
          ? "Select 1 booth for this booth type."
          : `Select 2 booths for this booth type. A 10' x 20' booth spans two spaces.`,
    };
  }

  const allowed = ZONES_BY_CATEGORY[category];
  const selected: SelectableBooth[] = [];
  for (const code of codes) {
    const booth = booths.find((b) => b.code === code);
    if (!booth) return { ok: false, error: `Booth ${code} does not exist.` };
    if (!allowed.includes(booth.zone as Zone)) {
      return {
        ok: false,
        error: `Booth ${code} is not in a zone available for your booth type (${allowed.join(", ")}).`,
      };
    }
    selected.push(booth);
  }

  if (selected.length === 2 && !selected[0].adjacent.includes(selected[1].code)) {
    return {
      ok: false,
      error: "The two booths must be next to each other in the same row.",
    };
  }

  return { ok: true };
}
