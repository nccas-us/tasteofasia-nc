"use server";

import { createClient } from "@/lib/supabase/server";
import { contactMessageSchema } from "@/lib/validators/contact";

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  values?: Record<string, string>;
};

function extractValues(formData: FormData): Record<string, string> {
  const v: Record<string, string> = {};
  for (const [key, val] of formData.entries()) {
    if (key !== "_honey") v[key] = typeof val === "string" ? val : "";
  }
  return v;
}

export async function submitContactMessage(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const values = extractValues(formData);

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    topic: formData.get("topic") || undefined,
    message: formData.get("message"),
    _honey: formData.get("_honey"),
  };

  const result = contactMessageSchema.safeParse(raw);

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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { _honey, ...data } = result.data;

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("contact_messages").insert(data);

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
        "The contact system is not available right now. Please try again later.",
      values,
    };
  }

  return {
    success: true,
    message:
      "Your message has been sent! We will get back to you by email.",
  };
}
