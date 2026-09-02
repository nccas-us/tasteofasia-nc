"use server";

import { createServiceClient } from "@/lib/supabase/service";
import { requireAdmin } from "@/lib/supabase/admin";
import { toPublicBooths, type BoothRow, type PublicBooth } from "@/lib/booth-map/present";

const SELECT =
  "code, zone, category, status, application_id, vendor_applications(business_name)";

export async function getBoothMap(
  opts: { admin?: boolean } = {}
): Promise<PublicBooth[]> {
  // Requested booths carry the names of applicants who may still be rejected,
  // so the admin view authorizes itself rather than trusting its caller's page.
  if (opts.admin) await requireAdmin();

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("booths").select(SELECT);
  if (error || !data) {
    if (error) console.error("[booths] getBoothMap failed:", error.message);
    return [];
  }
  return toPublicBooths(data as unknown as BoothRow[], {
    includeNames: opts.admin === true,
  });
}

/**
 * Claims booths for an application with a compare-and-swap: the update only
 * matches rows still marked available, so two vendors racing for the same
 * booth cannot both win.
 *
 * If only part of the selection is won, the won rows are released again and
 * nothing is claimed — a vendor should never end up holding half of a
 * 10' x 20' booth.
 */
export async function claimBooths(
  applicationId: string,
  codes: string[]
): Promise<{ claimed: string[]; failed: string[] }> {
  if (codes.length === 0) return { claimed: [], failed: [] };

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("booths")
    .update({
      status: "requested",
      application_id: applicationId,
      updated_at: new Date().toISOString(),
    })
    .in("code", codes)
    .eq("status", "available")
    .select("code");

  const claimed = error || !data ? [] : data.map((r) => r.code as string);

  if (claimed.length !== codes.length) {
    if (claimed.length > 0) {
      const { error: rollbackError } = await supabase
        .from("booths")
        .update({ status: "available", application_id: null })
        .in("code", claimed);

      // A failed rollback strands these booths as requested against an
      // application the caller is about to be told claimed nothing. Log loudly:
      // only an admin can clear them.
      if (rollbackError) {
        console.error(
          `[booths] rollback failed for ${claimed.join(", ")} on application ${applicationId}:`,
          rollbackError.message
        );
      }
    }
    return { claimed: [], failed: codes };
  }

  return { claimed, failed: [] };
}

export async function releaseBoothsForApplication(
  applicationId: string
): Promise<void> {
  const supabase = createServiceClient();
  await supabase
    .from("booths")
    .update({
      status: "available",
      application_id: null,
      updated_at: new Date().toISOString(),
    })
    .eq("application_id", applicationId);
}

/**
 * Keeps booth state in step with the application's review status:
 * accepting confirms the vendor's booths, rejecting or waitlisting frees them.
 */
export async function syncBoothsToApplicationStatus(
  applicationId: string,
  status: string
): Promise<void> {
  const supabase = createServiceClient();

  if (status === "accepted") {
    await supabase
      .from("booths")
      .update({ status: "confirmed", updated_at: new Date().toISOString() })
      .eq("application_id", applicationId)
      .eq("status", "requested");
    return;
  }

  if (status === "rejected" || status === "waitlist") {
    await releaseBoothsForApplication(applicationId);
  }
}

export async function adminSetBoothBlocked(
  code: string,
  reason: string | null
): Promise<void> {
  await requireAdmin();
  const supabase = createServiceClient();
  await supabase
    .from("booths")
    .update({
      status: reason ? "blocked" : "available",
      blocked_reason: reason,
      application_id: null,
      updated_at: new Date().toISOString(),
    })
    .eq("code", code);
}
