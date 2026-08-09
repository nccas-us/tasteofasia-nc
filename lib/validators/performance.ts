import { z } from "zod";

// Multi-select classification (checkboxes on the form). "Other" adds free text.
export const PERFORMANCE_CLASSIFICATIONS = [
  "Dance",
  "Vocal",
  "Instrumental",
  "Martial Arts",
] as const;

// Grid rows on the form: the requested stage time slots.
export const PERFORMANCE_TIME_SLOTS = [
  "11:30am–1:30pm",
  "1:30pm–3:00pm",
  "3:00pm–4:30pm",
  "4:30pm–5:30pm",
] as const;

// Group-leader disclosures — all must be acknowledged to submit.
export const DISCLOSURE_ITEMS = [
  "I understand that submitting this application doesn't guarantee acceptance into Taste of Asia Fest.",
  "I have read and agree to the guidelines above and certify that all information included is accurate.",
  "I acknowledge that I have read, understood, agree and signed to the Waiver and Release of Liability.",
] as const;

// Max performance length is 5:30 (330 seconds).
export const MAX_DURATION_SECONDS = 330;

export function durationToSeconds(value: string): number | null {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(value.trim());
  if (!match) return null;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

export const performanceApplicationSchema = z
  .object({
    group_name: z.string().min(1, "Performance team name is required"),
    group_bio: z.string().min(1, "Team introduction is required"),
    contact_name: z.string().min(1, "Contact name is required"),
    email: z.email({ error: "Valid email is required" }),
    phone: z.string().min(1, "Phone number is required"),
    performance_classification: z
      .array(z.enum(PERFORMANCE_CLASSIFICATIONS))
      .min(1, "Select at least one classification"),
    classification_other: z.string().optional(),
    performance_title: z.string().min(1, "Performance title is required"),
    performance_description: z
      .string()
      .min(1, "Performance description is required"),
    duration: z
      .string()
      .min(1, "Duration is required")
      .regex(/^\d{1,2}:[0-5]\d$/, "Use mm:ss format, e.g. 4:30"),
    performer_count: z.coerce
      .number()
      .int()
      .min(1, "At least 1 performer")
      .max(200, "Maximum 200 performers"),
    performed_before: z.string().min(1, "This field is required"),
    age_range: z.string().min(1, "This field is required"),
    equipment_needs: z
      .string()
      .min(1, "List your equipment needs (or enter “None”)"),
    preferred_time_first: z.enum(PERFORMANCE_TIME_SLOTS, {
      error: "Select a first-choice time",
    }),
    preferred_time_second: z.enum(PERFORMANCE_TIME_SLOTS, {
      error: "Select a second-choice time",
    }),
    video_option: z.enum(["provide", "later"], {
      error: "Please choose a video option",
    }),
    video_links: z.string().optional(),
    parade_participation: z.enum(["Yes", "No"], {
      error: "Please let us know if your team will join the Cultural Parade",
    }),
    disclosure_agreed: z.literal(true, {
      error: "You must acknowledge all disclosures to submit",
    }),
    waiver_agreement_name: z
      .string()
      .min(1, "Please read and sign the Waiver and Release of Liability"),
    waiver_signed_date: z
      .string()
      .min(1, "Please read and sign the Waiver and Release of Liability"),
  })
  .refine(
    (d) => d.video_option !== "provide" || (d.video_links?.trim().length ?? 0) > 0,
    { path: ["video_links"], error: "Please provide your video link" }
  )
  .refine(
    (d) => {
      const seconds = durationToSeconds(d.duration);
      return seconds === null || seconds <= MAX_DURATION_SECONDS;
    },
    { path: ["duration"], error: "Duration cannot exceed 5:30" }
  )
  .refine((d) => d.preferred_time_first !== d.preferred_time_second, {
    path: ["preferred_time_second"],
    error: "Choose a different time than your first choice",
  });

export type PerformanceApplicationInput = z.input<
  typeof performanceApplicationSchema
>;
