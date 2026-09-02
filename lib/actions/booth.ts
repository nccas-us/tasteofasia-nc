"use server";

import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/service";
import { requireAdmin } from "@/lib/supabase/admin";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { toPublicBooths, type BoothRow, type PublicBooth } from "@/lib/booth-map/present";
import { validateSelection, diffSelection } from "@/lib/booth-map/rules";
import { BOOTHS } from "@/lib/booth-map/geometry";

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

export type BoothSelectState = {
  success: boolean;
  message: string;
  error?: string;
};

function parseCodes(formData: FormData): string[] {
  return String(formData.get("booth_codes") ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
}

async function currentBoothCodes(
  supabase: ReturnType<typeof createServiceClient>,
  applicationId: string
): Promise<string[]> {
  const { data } = await supabase
    .from("booths")
    .select("code")
    .eq("application_id", applicationId);
  return (data ?? []).map((r) => r.code as string);
}

/** Codes currently assigned to an application — used to seed the pickers. */
export async function getApplicationBoothCodes(
  applicationId: string
): Promise<string[]> {
  const supabase = createServiceClient();
  return currentBoothCodes(supabase, applicationId);
}

/**
 * Moves an application's booth set from whatever it holds now to `codes`,
 * touching only what changed. Additions are claimed BEFORE releases so a
 * failure leaves the existing selection intact.
 *
 * `enforceAvailability` distinguishes the two callers:
 *  - true  (vendor): every added booth must be free right now; the claim is a
 *    compare-and-swap so a race cannot double-book.
 *  - false (admin): reassign anything except a blocked booth, overriding a
 *    booth already held by another application. Blocked codes are skipped and
 *    reported.
 */
async function reassignBooths({
  applicationId,
  codes,
  enforceAvailability,
}: {
  applicationId: string;
  codes: string[];
  enforceAvailability: boolean;
}): Promise<{ ok: true; skipped: string[] } | { ok: false; error: string }> {
  const supabase = createServiceClient();
  const current = await currentBoothCodes(supabase, applicationId);
  const { toRelease, toAdd } = diffSelection(current, codes);

  let addable = toAdd;
  let skipped: string[] = [];

  if (toAdd.length) {
    const { data } = await supabase
      .from("booths")
      .select("code, status")
      .in("code", toAdd);
    const rows = data ?? [];

    const missing = toAdd.filter((c) => !rows.some((r) => r.code === c));
    if (missing.length) {
      return { ok: false, error: `Booth ${missing.join(", ")} does not exist.` };
    }

    if (enforceAvailability) {
      const unavailable = rows
        .filter((r) => r.status !== "available")
        .map((r) => r.code as string);
      if (unavailable.length) {
        return {
          ok: false,
          error: `Booth ${unavailable.join(", ")} is no longer available. Please choose another.`,
        };
      }
    } else {
      skipped = rows
        .filter((r) => r.status === "blocked")
        .map((r) => r.code as string);
      addable = toAdd.filter((c) => !skipped.includes(c));
    }
  }

  if (addable.length) {
    if (enforceAvailability) {
      const { failed } = await claimBooths(applicationId, addable);
      if (failed.length) {
        return {
          ok: false,
          error: `Booth ${failed.join(", ")} was just taken. Please choose another.`,
        };
      }
    } else {
      const { error } = await supabase
        .from("booths")
        .update({
          status: "requested",
          application_id: applicationId,
          updated_at: new Date().toISOString(),
        })
        .in("code", addable);
      if (error) {
        return { ok: false, error: "Could not assign those booths. Please try again." };
      }
    }
  }

  if (toRelease.length) {
    await supabase
      .from("booths")
      .update({
        status: "available",
        application_id: null,
        updated_at: new Date().toISOString(),
      })
      .in("code", toRelease);
  }

  return { ok: true, skipped };
}

/**
 * Vendor self-service: an applicant picks/updates their own booth without
 * re-submitting the application. Ownership is proven by the vendor session's
 * email matching the application, and the selection is validated against the
 * application's booth type just like the browser picker.
 */
export async function setMyBooths(
  _prev: BoothSelectState,
  formData: FormData
): Promise<BoothSelectState> {
  const session = await getVendorSession();
  if (!session) {
    return { success: false, message: "Please verify your email first." };
  }

  const applicationId = String(formData.get("application_id") ?? "");
  if (!applicationId) {
    return { success: false, message: "Missing application." };
  }
  const codes = parseCodes(formData);

  const supabase = createServiceClient();
  const { data: app } = await supabase
    .from("vendor_applications")
    .select("id, email, booth_type")
    .eq("id", applicationId)
    .single();

  if (!app || app.email !== session.email) {
    return {
      success: false,
      message: "You do not have permission to edit this application.",
    };
  }

  const check = validateSelection(app.booth_type ?? "", codes, BOOTHS);
  if (!check.ok) {
    return { success: false, message: "Please fix your booth selection.", error: check.error };
  }

  const result = await reassignBooths({
    applicationId,
    codes,
    enforceAvailability: true,
  });
  if (!result.ok) {
    return { success: false, message: result.error };
  }

  revalidatePath("/my-application/view");
  revalidatePath(`/my-application/booth/${applicationId}`);

  return {
    success: true,
    message: codes.length
      ? `Your booth request is saved: ${codes.join(" + ")}. We confirm it when we accept your application.`
      : "Your booth selection has been cleared.",
  };
}

/**
 * Admin override: assign or change a vendor's booths from the admin dashboard,
 * ignoring zone/count rules and overriding booths held by others. If the
 * application is already accepted, its booths are re-confirmed so the map stays
 * in step with the vendor's confirmed status.
 */
export async function adminSetBooths(
  _prev: BoothSelectState,
  formData: FormData
): Promise<BoothSelectState> {
  await requireAdmin();

  const applicationId = String(formData.get("application_id") ?? "");
  if (!applicationId) {
    return { success: false, message: "Missing application." };
  }
  const codes = parseCodes(formData);

  const result = await reassignBooths({
    applicationId,
    codes,
    enforceAvailability: false,
  });
  if (!result.ok) {
    return { success: false, message: result.error };
  }

  // Keep the map consistent if this vendor is already accepted.
  const supabase = createServiceClient();
  const { data: app } = await supabase
    .from("vendor_applications")
    .select("status")
    .eq("id", applicationId)
    .single();
  if (app?.status === "accepted") {
    await syncBoothsToApplicationStatus(applicationId, "accepted");
  }

  revalidatePath(`/admin/vendors/${applicationId}`);
  revalidatePath("/admin/vendors");

  let message = codes.length
    ? `Booths assigned: ${codes.join(" + ")}.`
    : "Booth assignment cleared.";
  if (result.skipped.length) {
    message += ` Skipped blocked booth(s): ${result.skipped.join(", ")}.`;
  }
  return { success: true, message };
}
