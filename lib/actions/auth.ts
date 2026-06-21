"use server";

import bcrypt from "bcryptjs";
import { createServiceClient } from "@/lib/supabase/service";
import { createSession, destroySession, getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export type AuthFormState = {
  success: boolean;
  message: string;
};

export async function signIn(
  _prev: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, message: "Email and password are required." };
  }

  const supabase = createServiceClient();
  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, email, role, first_name, last_name, password_hash")
    .eq("email", email.toLowerCase().trim())
    .single();

  if (!admin || !admin.password_hash) {
    return { success: false, message: "Invalid email or password." };
  }

  const valid = await bcrypt.compare(password, admin.password_hash);
  if (!valid) {
    return { success: false, message: "Invalid email or password." };
  }

  await createSession({
    id: admin.id,
    email: admin.email,
    role: admin.role,
    firstName: admin.first_name ?? "",
    lastName: admin.last_name ?? "",
  });

  redirect("/admin");
}

export async function createAdminUser(
  _prev: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const session = await getSession();
  if (!session) {
    return { success: false, message: "Unauthorized." };
  }

  const firstName = formData.get("first_name") as string;
  const lastName = formData.get("last_name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = (formData.get("role") as string) || "admin";

  if (!email || !password) {
    return { success: false, message: "Email and password are required." };
  }

  if (!firstName?.trim()) {
    return { success: false, message: "First name is required." };
  }

  if (password.length < 6) {
    return {
      success: false,
      message: "Password must be at least 6 characters.",
    };
  }

  const supabase = createServiceClient();

  const { data: existing } = await supabase
    .from("admin_users")
    .select("id")
    .eq("email", email.toLowerCase().trim())
    .single();

  if (existing) {
    return {
      success: false,
      message: "An account with this email already exists.",
    };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const { error } = await supabase.from("admin_users").insert({
    first_name: firstName.trim(),
    last_name: lastName?.trim() || null,
    email: email.toLowerCase().trim(),
    role,
    password_hash: passwordHash,
  });

  if (error) {
    return { success: false, message: "Something went wrong." };
  }

  return {
    success: true,
    message: `Admin user ${email} created successfully.`,
  };
}

export async function signOut() {
  await destroySession();
  redirect("/auth/login");
}
