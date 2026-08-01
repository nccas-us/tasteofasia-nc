"use server";

import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { vendorApplicationSchema } from "@/lib/validators/vendor";
import { sendApplicationConfirmation } from "@/lib/email/send-confirmation";
import {
  calculateTotalBalance,
  parseDiscountAdjustment,
} from "@/lib/constants";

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
    total_balance: formData.get("total_balance") || "",
    paid: formData.getAll("paid").pop() || "No",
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

  const d = result.data;
  await sendApplicationConfirmation({
    to: d.email,
    applicationType: "Vendor Application",
    applicantName: d.first_last_name || d.main_contact,
    fields: [
      { label: "Business / Non-profit Name", value: d.business_name },
      { label: "First & Last Name", value: d.first_last_name },
      { label: "Email", value: d.email },
      { label: "Phone", value: d.phone },
      { label: "Main Contact", value: d.main_contact },
      { label: "Asian Country", value: d.asian_country },
      { label: "Non-Profit", value: d.is_nonprofit },
      { label: "Items Selling", value: d.items_selling },
      { label: "Booth Type", value: d.booth_type },
      { label: "Service Window", value: d.service_window },
      { label: "Truck Dimensions", value: d.truck_dimensions },
      { label: "Tables", value: d.tables },
      { label: "Electrical Outlets", value: d.electrical_outlets },
      { label: "Chairs", value: d.chairs },
      { label: "Tents", value: d.tents },
      { label: "Total Balance", value: d.total_balance },
      { label: "Agreement Signed By", value: d.agreement_name },
      { label: "Signature Date", value: d.signature },
    ],
  });

  return {
    success: true,
    message:
      "Your application has been submitted! We will review it and follow up by email.",
  };
}

function parseFormFields(formData: FormData) {
  return {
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
    total_balance: formData.get("total_balance") || "",
    paid: formData.getAll("paid").pop() || "No",
    signature: formData.get("signature"),
    agreement_name: formData.get("agreement_name"),
  };
}

export async function updateVendorApplication(
  _prev: VendorFormState,
  formData: FormData
): Promise<VendorFormState> {
  const values = extractValues(formData);
  const applicationId = formData.get("application_id") as string;

  if (!applicationId) {
    return { success: false, message: "Application ID is missing.", values };
  }

  const session = await getVendorSession();
  if (!session) {
    return { success: false, message: "Please verify your email first.", values };
  }

  const raw = parseFormFields(formData);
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
    const supabase = createServiceClient();

    const { data: existing } = await supabase
      .from("vendor_applications")
      .select("email, discount_adjustment, created_at")
      .eq("id", applicationId)
      .single();

    if (!existing || existing.email !== session.email) {
      return {
        success: false,
        message: "You do not have permission to edit this application.",
        values,
      };
    }

    // The discount is admin-only, so recompute the balance from the stored
    // value rather than trusting the total the browser submitted. Pricing is
    // pinned to the original submission date, so editing never costs a vendor
    // their early-bird rate.
    const d = result.data;
    const recalculated = calculateTotalBalance(
      d.booth_type,
      d.tables,
      d.chairs,
      d.electrical_outlets,
      d.tents,
      parseDiscountAdjustment(existing.discount_adjustment),
      existing.created_at
    );

    const { error } = await supabase
      .from("vendor_applications")
      .update(
        recalculated ? { ...d, total_balance: recalculated } : d
      )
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
      message: "The system is not available right now. Please try again later.",
      values,
    };
  }

  return {
    success: true,
    message: "Your application has been updated successfully!",
  };
}
