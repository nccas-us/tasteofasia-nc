"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/service";
import { requireAdmin } from "@/lib/supabase/admin";
import {
  calculateTotalBalance,
  parseDiscountAdjustment,
} from "@/lib/constants";

export async function updateStatus(
  table: string,
  id: string,
  status: string
) {
  await requireAdmin();
  const supabase = createServiceClient();

  const { error } = await supabase
    .from(table)
    .update({ status })
    .eq("id", id);

  if (error) throw new Error(`Failed to update status: ${error.message}`);

  revalidatePath("/admin");
}

export async function updateAdminNotes(
  table: string,
  id: string,
  adminNotes: string
) {
  await requireAdmin();
  const supabase = createServiceClient();

  const { error } = await supabase
    .from(table)
    .update({ admin_notes: adminNotes })
    .eq("id", id);

  if (error) throw new Error(`Failed to update notes: ${error.message}`);

  revalidatePath("/admin");
}

const TABLE_REDIRECT: Record<string, string> = {
  vendor_applications: "/admin/vendors",
  performance_applications: "/admin/performances",
  contact_messages: "/admin/messages",
};

export async function deleteRecord(table: string, id: string) {
  await requireAdmin();
  const supabase = createServiceClient();

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw new Error("Failed to delete record");

  revalidatePath("/admin");
  redirect(TABLE_REDIRECT[table] || "/admin");
}

export type AdminEditState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function adminUpdateVendor(
  _prev: AdminEditState,
  formData: FormData
): Promise<AdminEditState> {
  await requireAdmin();
  const id = formData.get("id") as string;
  if (!id) return { success: false, message: "Missing ID." };

  const data: Record<string, unknown> = {};
  for (const key of [
    "email", "first_last_name", "asian_country", "main_contact",
    "business_name", "is_nonprofit", "items_selling", "phone",
    "booth_type", "service_window", "truck_dimensions",
    "signature", "agreement_name", "total_balance", "adjustment_reason",
  ]) {
    const val = formData.get(key);
    if (val !== null) data[key] = val;
  }
  data.paid = formData.getAll("paid").pop() || "No";
  for (const key of ["tables", "electrical_outlets", "chairs", "tents"]) {
    const val = formData.get(key);
    data[key] = val ? parseInt(val as string, 10) : 0;
  }

  const supabase = createServiceClient();
  const { data: existing } = await supabase
    .from("vendor_applications")
    .select("created_at")
    .eq("id", id)
    .single();

  const discount = parseDiscountAdjustment(formData.get("discount_adjustment"));
  data.discount_adjustment = discount;
  // Recompute server-side so the stored balance always matches the adjustment,
  // priced from the original submission date so an edit never revokes an
  // early-bird rate.
  const recalculated = calculateTotalBalance(
    String(data.booth_type ?? ""),
    data.tables as number,
    data.chairs as number,
    data.electrical_outlets as number,
    data.tents as number,
    discount,
    existing?.created_at
  );
  if (recalculated) data.total_balance = recalculated;

  const { error } = await supabase
    .from("vendor_applications")
    .update(data)
    .eq("id", id);

  if (error) return { success: false, message: "Failed to save changes." };

  revalidatePath(`/admin/vendors/${id}`);
  redirect(`/admin/vendors/${id}`);
}

export async function adminUpdatePerformance(
  _prev: AdminEditState,
  formData: FormData
): Promise<AdminEditState> {
  await requireAdmin();
  const id = formData.get("id") as string;
  if (!id) return { success: false, message: "Missing ID." };

  const data: Record<string, unknown> = {};
  for (const key of [
    "group_name", "group_bio", "contact_name", "email", "phone",
    "performance_type", "performance_title", "performance_description",
    "duration", "performed_before", "age_range", "equipment_needs",
    "preferred_time_first", "preferred_time_second", "parade_participation",
    "video_links", "waiver_agreement_name", "waiver_signed_date",
  ]) {
    const val = formData.get(key);
    if (val !== null) data[key] = val;
  }
  const performerCount = formData.get("performer_count");
  data.performer_count = performerCount
    ? parseInt(performerCount as string, 10)
    : null;
  data.video_pending = formData.get("video_pending") === "true";
  data.disclosure_agreed = formData.get("disclosure_agreed") === "true";

  const supabase = createServiceClient();
  const { error } = await supabase
    .from("performance_applications")
    .update(data)
    .eq("id", id);

  if (error) return { success: false, message: "Failed to save changes." };

  revalidatePath(`/admin/performances/${id}`);
  redirect(`/admin/performances/${id}`);
}

export async function adminUpdateMessage(
  _prev: AdminEditState,
  formData: FormData
): Promise<AdminEditState> {
  await requireAdmin();
  const id = formData.get("id") as string;
  if (!id) return { success: false, message: "Missing ID." };

  const data: Record<string, unknown> = {};
  for (const key of ["name", "email", "phone", "topic", "message"]) {
    const val = formData.get(key);
    if (val !== null) data[key] = val;
  }

  const supabase = createServiceClient();
  const { error } = await supabase
    .from("contact_messages")
    .update(data)
    .eq("id", id);

  if (error) return { success: false, message: "Failed to save changes." };

  revalidatePath(`/admin/messages/${id}`);
  redirect(`/admin/messages/${id}`);
}
