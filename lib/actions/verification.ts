"use server";

import { createServiceClient } from "@/lib/supabase/service";
import { Resend } from "resend";
import { createVendorSession } from "@/lib/auth/vendor-session";
import { redirect } from "next/navigation";

export type VerifyFormState = {
  success: boolean;
  message: string;
  step: "email" | "code";
  email?: string;
};

function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendVerificationCode(
  _prev: VerifyFormState,
  formData: FormData
): Promise<VerifyFormState> {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  if (!email) {
    return { success: false, message: "Email is required.", step: "email" };
  }

  if (!process.env.RESEND_API_KEY) {
    return {
      success: false,
      message: "Email service is not configured. Please contact the site administrator.",
      step: "email",
    };
  }

  const supabase = createServiceClient();

  const [vendorRes, performanceRes] = await Promise.all([
    supabase.from("vendor_applications").select("id").eq("email", email).limit(1),
    supabase
      .from("performance_applications")
      .select("id")
      .eq("email", email)
      .limit(1),
  ]);

  const hasApplication =
    (vendorRes.data?.length ?? 0) > 0 ||
    (performanceRes.data?.length ?? 0) > 0;

  if (!hasApplication) {
    return {
      success: false,
      message: "No applications found for this email address.",
      step: "email",
    };
  }

  const code = generateCode();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  await supabase.from("verification_codes").delete().eq("email", email);

  const { error: insertError } = await supabase
    .from("verification_codes")
    .insert({ email, code, expires_at: expiresAt });

  if (insertError) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      step: "email",
    };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const fromAddress = process.env.EMAIL_FROM || "Taste of Asia NC <onboarding@resend.dev>";
    // The Resend SDK reports API failures via the returned `error`, not by
    // throwing — an unchecked send can "succeed" without delivering anything.
    const { error: sendError } = await resend.emails.send({
      from: fromAddress,
      to: email,
      subject: "Your Verification Code - Taste of Asia NC",
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
          <h2 style="color: #C62828;">Taste of Asia NC</h2>
          <p>Your verification code is:</p>
          <p style="font-size: 32px; font-weight: bold; letter-spacing: 4px; color: #1F2937;">${code}</p>
          <p style="color: #6B7280; font-size: 14px;">This code expires in 10 minutes.</p>
          <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />
          <p style="color: #9CA3AF; font-size: 12px;">If you did not request this code, please ignore this email.</p>
        </div>
      `,
    });
    if (sendError) {
      console.error("Resend send failed:", sendError);
      return {
        success: false,
        message: "Failed to send verification email. Please try again.",
        step: "email",
      };
    }
  } catch (err) {
    console.error("Resend send threw:", err);
    return {
      success: false,
      message: "Failed to send verification email. Please try again.",
      step: "email",
    };
  }

  return {
    success: true,
    message: "Verification code sent! Check your email.",
    step: "code",
    email,
  };
}

export async function verifyCode(
  _prev: VerifyFormState,
  formData: FormData
): Promise<VerifyFormState> {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const code = (formData.get("code") as string)?.trim();

  if (!email || !code) {
    return {
      success: false,
      message: "Email and code are required.",
      step: "code",
      email,
    };
  }

  const supabase = createServiceClient();
  const { data } = await supabase
    .from("verification_codes")
    .select("*")
    .eq("email", email)
    .eq("code", code)
    .single();

  if (!data) {
    return {
      success: false,
      message: "Invalid verification code.",
      step: "code",
      email,
    };
  }

  if (new Date(data.expires_at) < new Date()) {
    return {
      success: false,
      message: "Verification code has expired. Please request a new one.",
      step: "email",
    };
  }

  await supabase.from("verification_codes").delete().eq("email", email);
  await createVendorSession(email);
  redirect("/my-application/view");
}
