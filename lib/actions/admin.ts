"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { requireAdmin } from "@/lib/supabase/admin";

export async function updateStatus(
  table: string,
  id: string,
  status: string
) {
  await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase
    .from(table)
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error("Failed to update status");

  revalidatePath("/admin");
}

export async function updateAdminNotes(
  table: string,
  id: string,
  adminNotes: string
) {
  await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase
    .from(table)
    .update({ admin_notes: adminNotes, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error("Failed to update notes");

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
    "signature", "agreement_name", "total_balance",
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
    "group_name", "performance_type", "group_bio", "video_links",
    "contact_name", "email", "phone", "audio_needs", "setup_notes",
  ]) {
    const val = formData.get(key);
    if (val !== null) data[key] = val;
  }
  for (const key of ["performer_count", "duration_minutes"]) {
    const val = formData.get(key);
    data[key] = val ? parseInt(val as string, 10) : null;
  }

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
