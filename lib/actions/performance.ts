"use server";

import { createClient } from "@/lib/supabase/server";
import {
  performanceApplicationSchema,
  DISCLOSURE_ITEMS,
} from "@/lib/validators/performance";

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

export async function submitPerformanceApplication(
  _prev: PerformanceFormState,
  formData: FormData
): Promise<PerformanceFormState> {
  const values = extractValues(formData);

  const raw = {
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
    disclosure_agreed:
      formData.getAll("disclosure").length === DISCLOSURE_ITEMS.length,
    waiver_agreement_name: formData.get("waiver_agreement_name"),
    waiver_signed_date: formData.get("waiver_signed_date"),
  };

  const result = performanceApplicationSchema.safeParse(raw);

  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = [];
      fieldErrors[key].push(issue.message);
    }
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: fieldErrors,
      values,
    };
  }

  const {
    performance_classification,
    classification_other,
    video_option,
    video_links,
    ...rest
  } = result.data;

  // Combine the checked classifications (plus any "Other" text) into the
  // single performance_type column.
  const classifications: string[] = [...performance_classification];
  if (classification_other?.trim()) {
    classifications.push(classification_other.trim());
  }

  const record = {
    ...rest,
    performance_type: classifications.join(", "),
    // Option B: no link yet — flag it and leave video_links empty.
    video_pending: video_option === "later",
    video_links: video_option === "provide" ? video_links?.trim() ?? "" : "",
  };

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

  return {
    success: true,
    message:
      "Your application has been submitted! We will review it and follow up by email.",
  };
}
