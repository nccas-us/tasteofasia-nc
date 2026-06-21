import { redirect } from "next/navigation";
import { createClient } from "./server";

export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { data: adminUser } = await supabase
    .from("admin_users")
    .select("role")
    .eq("email", user.email!)
    .single();

  if (!adminUser) redirect("/auth/login");

  return { user, role: adminUser.role as string };
}
