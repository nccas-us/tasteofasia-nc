import { redirect } from "next/navigation";
import { getSession, type AdminSession } from "@/lib/auth/session";

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) redirect("/auth/login");
  return session;
}
