export const SITE = {
  name: "Taste of Asia NC",
  tagline: "Celebrate Asian food, culture, music, dance, and community in North Carolina.",
  eventDate: "October 3, 2026",
  eventDateISO: "2026-10-03",
  location: "Moore Square, Raleigh NC",
  domain: "tasteofasia-nc.org",
  description:
    "Taste of Asia NC brings together local restaurants, food vendors, cultural organizations, artists, performers, families, and community partners for a full-day celebration of Asian culture and community.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Plan Your Visit", href: "/plan-your-visit" },
  { label: "Vendors", href: "/vendors" },
  { label: "Performances", href: "/performances" },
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
