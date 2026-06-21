"use client";

import { vendorSignOut } from "@/lib/actions/vendor-auth";

export function VendorSignOut() {
  return (
    <form action={vendorSignOut}>
      <button
        type="submit"
        className="text-sm text-muted-foreground underline hover:text-brand-ink"
      >
        Sign out
      </button>
    </form>
  );
}
