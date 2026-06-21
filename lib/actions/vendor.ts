"use server";

import { createClient } from "@/lib/supabase/server";
import { vendorApplicationSchema } from "@/lib/validators/vendor";

export type VendorFormState = {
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

export async function submitVendorApplication(
  _prev: VendorFormState,
  formData: FormData
): Promise<VendorFormState> {
  const values = extractValues(formData);

  const raw = {
    email: formData.get("email"),
    first_last_name: formData.get("first_last_name"),
    asian_country: formData.get("asian_country"),
    main_contact: formData.get("main_contact"),
    business_name: formData.get("business_name"),
    is_nonprofit: formData.get("is_nonprofit"),
    items_selling: formData.get("items_selling"),
    phone: formData.get("phone"),
    booth_type: formData.get("booth_type"),
    service_window: formData.get("service_window"),
    truck_dimensions: formData.get("truck_dimensions"),
    tables: formData.get("tables") || "0",
    electrical_outlets: formData.get("electrical_outlets") || "0",
    chairs: formData.get("chairs") || "0",
    tents: formData.get("tents") || "0",
    signature: formData.get("signature"),
    agreement_name: formData.get("agreement_name"),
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
