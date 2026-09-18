"use server";

import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { sendApplicationConfirmation } from "@/lib/email/send-confirmation";
import {
  performanceApplicationSchema,
  DISCLOSURE_ITEMS,
} from "@/lib/validators/performance";
import { PERFORMANCE_REGISTRATION_CLOSED } from "@/lib/constants";

export type PerformanceFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  values?: Record<string, string | string[]>;
};

function extractValues(formData: FormData): Record<string, string | string[]> {
  const v: Record<string, string | string[]> = {};
  for (const [key, val] of formData.entries()) {
    if (typeof val !== "string") continue;
    const existing = v[key];
    if (existing === undefined) {
      v[key] = val;
    } else if (Array.isArray(existing)) {
      existing.push(val);
    } else {
      v[key] = [existing, val];
    }
  }
  return v;
}

function parsePerformanceRaw(formData: FormData) {
  return {
    group_name: formData.get("group_name"),
    group_bio: formData.get("group_bio"),
    contact_name: formData.get("contact_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    performance_classification: formData.getAll("performance_classification"),
    classification_other: formData.get("classification_other") || undefined,
    performance_title: formData.get("performance_title"),
    performance_description: formData.get("performance_description"),
    duration: formData.get("duration"),
    performer_count: formData.get("performer_count") || undefined,
    performed_before: formData.get("performed_before"),
    age_range: formData.get("age_range"),
    equipment_needs: formData.get("equipment_needs"),
    preferred_time_first: formData.get("preferred_time_first"),
    preferred_time_second: formData.get("preferred_time_second"),
    video_option: formData.get("video_option"),
    video_links: formData.get("video_links"),
    parade_participation: formData.get("parade_participation"),
    disclosure_agreed:
      formData.getAll("disclosure").length === DISCLOSURE_ITEMS.length,
    waiver_agreement_name: formData.get("waiver_agreement_name"),
    waiver_signed_date: formData.get("waiver_signed_date"),
  };
}

function fieldErrorsFrom(
  issues: readonly { path: PropertyKey[]; message: string }[]
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of issues) {
    const key = issue.path.map(String).join(".");
    if (!fieldErrors[key]) fieldErrors[key] = [];
    fieldErrors[key].push(issue.message);
  }
  return fieldErrors;
}

// Maps validated form data onto the performance_applications column shape.
function buildRecord(
  data: ReturnType<typeof performanceApplicationSchema.parse>
) {
  const {
    performance_classification,
    classification_other,
    video_option,
    video_links,
    ...rest
  } = data;

  // Combine the checked classifications (plus any "Other" text) into the
  // single performance_type column.
  const classifications: string[] = [...performance_classification];
  if (classification_other?.trim()) {
    classifications.push(classification_other.trim());
  }

  return {
    ...rest,
    performance_type: classifications.join(", "),
    // Option B: no link yet — flag it and leave video_links empty.
    video_pending: video_option === "later",
    video_links: video_option === "provide" ? video_links?.trim() ?? "" : "",
  };
}

export async function submitPerformanceApplication(
  _prev: PerformanceFormState,
  formData: FormData
): Promise<PerformanceFormState> {
  // Registration is closed once the deadline passes. The page hides the form,
  // but the action refuses submissions too so a stale or crafted request
  // cannot slip an application in.
  if (PERFORMANCE_REGISTRATION_CLOSED) {
    return {
      success: false,
      message:
        "Performance registration is closed for this year. Please apply early next year.",
    };
  }

  const values = extractValues(formData);

  const result = performanceApplicationSchema.safeParse(
    parsePerformanceRaw(formData)
  );

  if (!result.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrorsFrom(result.error.issues),
      values,
    };
  }

  const record = buildRecord(result.data);

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("performance_applications")
      .insert(record);

    if (error) {
      return {
        success: false,
        message: "Something went wrong. Please try again later.",
        values,
      };
    }
  } catch {
    return {
      success: false,
      message:
        "The application system is not available right now. Please try again later.",
      values,
    };
  }

  await sendApplicationConfirmation({
    to: record.email,
    applicationType: "Performance Application",
    applicantName: record.contact_name,
    fields: [
      { label: "Performance Team", value: record.group_name },
      { label: "Team Introduction", value: record.group_bio },
      { label: "Contact Name", value: record.contact_name },
      { label: "Email", value: record.email },
      { label: "Phone", value: record.phone },
      { label: "Classification", value: record.performance_type },
      { label: "Performance Title", value: record.performance_title },
      { label: "Performance Description", value: record.performance_description },
      { label: "Duration", value: record.duration },
      { label: "Number of Performers", value: record.performer_count },
      { label: "Performed Before", value: record.performed_before },
      { label: "Age Range / Under 18", value: record.age_range },
      { label: "Equipment Needed", value: record.equipment_needs },
      { label: "Preferred Time (1st)", value: record.preferred_time_first },
      { label: "Preferred Time (2nd)", value: record.preferred_time_second },
      { label: "1:30pm Cultural Parade", value: record.parade_participation },
      {
        label: "Video Link",
        value: record.video_pending ? "Will submit later" : record.video_links,
      },
      { label: "Waiver Signed By", value: record.waiver_agreement_name },
      { label: "Waiver Signed Date", value: record.waiver_signed_date },
    ],
  });

  return {
    success: true,
    message:
      "Your application has been submitted! We will review it and follow up by email.",
  };
}

export async function updatePerformanceApplication(
  _prev: PerformanceFormState,
  formData: FormData
): Promise<PerformanceFormState> {
  const values = extractValues(formData);
  const applicationId = formData.get("application_id") as string;

  if (!applicationId) {
    return { success: false, message: "Application ID is missing.", values };
  }

  const session = await getVendorSession();
  if (!session) {
    return {
      success: false,
      message: "Please verify your email first.",
      values,
    };
  }

  const result = performanceApplicationSchema.safeParse(
    parsePerformanceRaw(formData)
  );

  if (!result.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrorsFrom(result.error.issues),
      values,
    };
  }

  try {
    const supabase = createServiceClient();

    const { data: existing } = await supabase
      .from("performance_applications")
      .select("email")
      .eq("id", applicationId)
      .single();

    if (!existing || existing.email !== session.email) {
      return {
        success: false,
        message: "You do not have permission to edit this application.",
        values,
      };
    }

    const { error } = await supabase
      .from("performance_applications")
      .update(buildRecord(result.data))
      .eq("id", applicationId);

    if (error) {
      return {
        success: false,
        message: "Something went wrong. Please try again later.",
        values,
      };
    }
  } catch {
    return {
      success: false,
      message:
        "The system is not available right now. Please try again later.",
      values,
    };
  }

  return {
    success: true,
    message: "Your application has been updated successfully!",
  };
}
