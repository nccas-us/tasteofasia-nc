"use server";

import { createClient } from "@/lib/supabase/server";
import { vendorApplicationSchema } from "@/lib/validators/vendor";

export type VendorFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  values?: Record<string, string | boolean>;
};

function extractValues(formData: FormData): Record<string, string | boolean> {
  const v: Record<string, string | boolean> = {};
  for (const [key, val] of formData.entries()) {
    v[key] = typeof val === "string" ? val : "";
  }
  v.needs_electricity = formData.get("needs_electricity") === "on";
  v.needs_tent = formData.get("needs_tent") === "on";
  v.is_food_truck = formData.get("is_food_truck") === "on";
  return v;
}

export async function submitVendorApplication(
  _prev: VendorFormState,
  formData: FormData
): Promise<VendorFormState> {
  const values = extractValues(formData);

  const raw = {
    business_name: formData.get("business_name"),
    contact_name: formData.get("contact_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    vendor_type: formData.get("vendor_type"),
    cuisine_category: formData.get("cuisine_category"),
    menu_products: formData.get("menu_products"),
    needs_electricity: formData.get("needs_electricity") === "on",
    needs_tent: formData.get("needs_tent") === "on",
    is_food_truck: formData.get("is_food_truck") === "on",
    permit_notes: formData.get("permit_notes"),
    insurance_notes: formData.get("insurance_notes"),
    notes: formData.get("notes"),
  };

  const result = vendorApplicationSchema.safeParse(raw);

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
      .from("vendor_applications")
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
