"use server";

import { createClient } from "@/lib/supabase/server";
import { performanceApplicationSchema } from "@/lib/validators/performance";

export type PerformanceFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  values?: Record<string, string>;
};

function extractValues(formData: FormData): Record<string, string> {
  const v: Record<string, string> = {};
  for (const [key, val] of formData.entries()) {
    v[key] = typeof val === "string" ? val : "";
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
    contact_name: formData.get("contact_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    performance_type: formData.get("performance_type"),
    performer_count: formData.get("performer_count") || undefined,
    duration_minutes: formData.get("duration_minutes") || undefined,
    audio_needs: formData.get("audio_needs"),
    group_bio: formData.get("group_bio"),
    video_links: formData.get("video_links"),
    setup_notes: formData.get("setup_notes"),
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

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("performance_applications")
      .insert(result.data);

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
