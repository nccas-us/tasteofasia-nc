import { Resend } from "resend";

export type ConfirmationField = {
  label: string;
  value: string | number | null | undefined;
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Emails the applicant a confirmation that their application was received,
 * with a summary of what they submitted. Never throws — a failed send must not
 * block the (already saved) application submission.
 */
export async function sendApplicationConfirmation(params: {
  to: string;
  applicationType: "Vendor Application" | "Performance Application";
  applicantName?: string;
  fields: ConfirmationField[];
}): Promise<void> {
  const { to, applicationType, applicantName, fields } = params;

  if (!to) return;
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — skipping confirmation email.");
    return;
  }

  const rows = fields
    .filter((f) => f.value !== null && f.value !== undefined && String(f.value).trim() !== "")
    .map(
      (f) =>
        `<tr>` +
        `<td style="padding:6px 12px 6px 0;color:#6B7280;vertical-align:top;white-space:nowrap;">${escapeHtml(f.label)}</td>` +
        `<td style="padding:6px 0;color:#1F2937;">${escapeHtml(String(f.value)).replace(/\n/g, "<br/>")}</td>` +
        `</tr>`
    )
    .join("");

  const greeting = applicantName?.trim()
    ? `Dear ${escapeHtml(applicantName.trim())},`
    : "Dear Applicant,";

  const html = `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color:#1F2937; line-height:1.5;">
      <h2 style="color:#C62828; margin-bottom:16px;">Taste of Asia NC</h2>
      <p>${greeting}</p>
      <p>Thank you for submitting your application to participate in Taste of Asia 2026! We have successfully received your application and appreciate your interest in being part of our event.</p>
      <p>Our committee is currently reviewing all applications. Once the review is complete, we will contact you regarding your application status. If selected, you will receive additional information, including participation details, payment instructions if there is a balance, and next steps.</p>
      <p>Thank you for your patience and support. We look forward to the possibility of having you join us at Taste of Asia 2026!</p>
      <p style="margin-top:24px;">
        Best regards,<br/>
        Taste of Asia Committee<br/>
        Taste of Asia NC<br/>
        <a href="mailto:tasteofasia.nc@gmail.com" style="color:#C62828;">tasteofasia.nc@gmail.com</a>
      </p>
      <hr style="border:none; border-top:1px solid #E5E7EB; margin:24px 0;" />
      <h3 style="color:#1F2937; font-size:16px; margin-bottom:8px;">Your ${escapeHtml(applicationType)} Summary</h3>
      <table style="border-collapse:collapse; font-size:14px; width:100%;">${rows}</table>
    </div>
  `;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const from =
      process.env.EMAIL_FROM || "Taste of Asia NC <onboarding@resend.dev>";
    // The Resend SDK reports API failures via the returned `error`, not by
    // throwing — an unchecked send can "succeed" without delivering anything.
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `Taste of Asia 2026 — ${applicationType} Received`,
      html,
    });
    if (error) {
      console.error("Confirmation email failed:", error);
    }
  } catch (err) {
    console.error("Confirmation email threw:", err);
  }
}
