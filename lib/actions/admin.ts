"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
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
