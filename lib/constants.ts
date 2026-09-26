export const SITE = {
  name: "Taste of Asia NC",
  tagline: "Celebrate Asian food, culture, music, dance, and community in North Carolina.",
  eventDate: "October 3, 2026",
  eventDateISO: "2026-10-03",
  eventTime: "11:00am - 6:00pm",
  location: "Moore Square, Raleigh NC",
  domain: "tasteofasia-nc.org",
  description:
    "Taste of Asia NC brings together local restaurants, food vendors, cultural organizations, artists, performers, families, and community partners for a full-day celebration of Asian culture and community.",
} as const;

/**
 * Performance registration is closed for the year once the deadline has
 * passed. Flip this back to false when applications reopen for the next
 * festival (and update PERFORMANCE_REGISTRATION_DEADLINE).
 */
export const PERFORMANCE_REGISTRATION_CLOSED: boolean = true;

/** The deadline that just passed, shown on the closed notice. */
export const PERFORMANCE_REGISTRATION_DEADLINE = "September 7, 2026";

export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590819232429",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/tasteofasia.nc/",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@tasteofasianc",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Plan Your Visit",
    href: "/plan-your-visit",
    children: [
      { label: "Visitor Info", href: "/plan-your-visit" },
      { label: "Parking Map", href: "/parking-map" },
    ],
  },
  {
    label: "Vendors",
    href: "/vendors",
    children: [
      { label: "Vendor Info", href: "/vendors" },
      { label: "Vendor Application", href: "/vendor-registration" },
      { label: "Booth Map", href: "/booth-map" },
      {
        label: "Booth Selection Instructions",
        href: "/VendorBoothSelectionInstructions.pdf",
        newTab: true,
      },
    ],
  },
  {
    label: "Performances",
    href: "/performances",
    children: [
      { label: "Performance Info", href: "/performances" },
      { label: "Stage Schedule", href: "/program" },
    ],
  },
  { label: "Sponsors", href: "/sponsors" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "My Application", href: "/my-application" },
] as const;

export const VENDOR_TYPES = [
  "Food",
  "Dessert",
  "Beverage",
  "Craft",
  "Nonprofit",
  "Sponsor Booth",
  "Other",
] as const;

export const APPLICATION_STATUSES = [
  "new",
  "reviewing",
  "accepted",
  "rejected",
  "waitlist",
] as const;

// Applications submitted on or before this moment keep early-bird pricing for
// the life of the application, including on later edits. Pinned to Eastern
// time so the cutoff is the same wherever the code runs (Vercel runs in UTC).
const EARLY_BIRD_DEADLINE = new Date("2026-08-01T23:59:59-04:00");

const BOOTH_PRICING: Record<string, { earlyBird: number; standard: number }> = {
  "Food Vendor Booth (10' x 10') - Early Bird: $249 | Standard: $349": { earlyBird: 249, standard: 349 },
  "Food Vendor Booth (10' x 20') - Early Bird: $488 | Standard: $688": { earlyBird: 488, standard: 688 },
  "Bazaar/Merchandise/Exhibitor Booth (10' x 10') - Early Bird: $199 | Standard: $299": { earlyBird: 199, standard: 299 },
  "Bazaar/Merchandise/Exhibitor Booth (10' x 20') - Early Bird: $388 | Standard: $588": { earlyBird: 388, standard: 588 },
  "Food Truck (10' x 20') - Early Bird: $499 | Standard: $599": { earlyBird: 499, standard: 599 },
  "Food Truck (Larger than 10' x 20') - Early Bird: $599 | Standard: $699": { earlyBird: 599, standard: 699 },
};

const EQUIPMENT_PRICING = {
  tables: 25,
  chairs: 10,
  electrical_outlets: 80,
  tents: 80,
} as const;

/** Parses a discount adjustment from form/DB input. Accepts "$25", "-10.50", 25. */
export function parseDiscountAdjustment(value: unknown): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  const parsed = parseFloat(String(value ?? "").replace(/[$,\s]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

/** Formats an amount as currency, keeping whole dollars free of trailing zeros. */
export function formatCurrency(amount: number): string {
  const abs = Math.abs(amount);
  const body = Number.isInteger(abs) ? String(abs) : abs.toFixed(2);
  return `${amount < 0 ? "-" : ""}$${body}`;
}

/**
 * Whether early-bird pricing applies to an application submitted at the given
 * time. Falls back to "now" for applications that have not been submitted yet.
 */
export function isEarlyBirdSubmission(
  submittedAt?: string | Date | null,
): boolean {
  const submitted = submittedAt ? new Date(submittedAt) : new Date();
  const at = Number.isNaN(submitted.getTime()) ? new Date() : submitted;
  return at <= EARLY_BIRD_DEADLINE;
}

export function calculateTotalBalance(
  boothType: string,
  tables: number,
  chairs: number,
  electricalOutlets: number,
  tents: number,
  discountAdjustment: number = 0,
  submittedAt?: string | Date | null,
): string {
  const isEarlyBird = isEarlyBirdSubmission(submittedAt);
  const booth = BOOTH_PRICING[boothType];
  if (!booth) return "";
  const boothFee = isEarlyBird ? booth.earlyBird : booth.standard;
  const total =
    boothFee +
    tables * EQUIPMENT_PRICING.tables +
    chairs * EQUIPMENT_PRICING.chairs +
    electricalOutlets * EQUIPMENT_PRICING.electrical_outlets +
    tents * EQUIPMENT_PRICING.tents;
  // A positive adjustment is a discount; a negative one is a surcharge.
  return formatCurrency(total - discountAdjustment);
}
