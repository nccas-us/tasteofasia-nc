"use server";

import { destroyVendorSession } from "@/lib/auth/vendor-session";
import { redirect } from "next/navigation";

export async function vendorSignOut() {
  await destroyVendorSession();
  redirect("/my-application");
}
