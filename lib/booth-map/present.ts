// Shapes raw booth rows for the client. Kept separate from the Server Action
// so the name-privacy rule is unit-testable without a database.
import type { BoothStatus } from "@/lib/booth-map/rules";

export interface BoothRow {
  code: string;
  zone: string;
  category: string;
  status: BoothStatus;
  application_id: string | null;
  vendor_applications: { business_name: string } | null;
}

export interface PublicBooth {
  code: string;
  status: BoothStatus;
  vendorName: string | null;
}

export function toPublicBooths(
  rows: BoothRow[],
  opts: { includeNames: boolean }
): PublicBooth[] {
  return rows.map((row) => ({
    code: row.code,
    status: row.status,
    // A requested booth belongs to an applicant who may still be rejected, so
    // their name is admin-only. Confirmed booths are public.
    vendorName:
      row.vendor_applications &&
      (opts.includeNames || row.status === "confirmed")
        ? row.vendor_applications.business_name
        : null,
  }));
}
