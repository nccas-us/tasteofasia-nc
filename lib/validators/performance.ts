import { z } from "zod";

const PERFORMANCE_TYPES = [
  "Dance",
  "Music",
  "Martial Arts",
  "Cultural Demonstration",
  "Youth Performance",
  "Other",
] as const;

export { PERFORMANCE_TYPES };

export const performanceApplicationSchema = z.object({
  group_name: z.string().min(1, "Group name is required"),
  contact_name: z.string().min(1, "Contact name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  performance_type: z.enum(PERFORMANCE_TYPES, {
    error: "Please select a performance type",
  }),
  performer_count: z.coerce
    .number()
    .int()
    .min(1, "At least 1 performer")
    .max(100, "Maximum 100 performers")
    .optional(),
  duration_minutes: z.coerce
    .number()
    .int()
    .min(1, "Duration must be at least 1 minute")
    .max(60, "Duration cannot exceed 60 minutes")
    .optional(),
  audio_needs: z.string().optional(),
  group_bio: z.string().optional(),
  video_links: z.string().optional(),
  setup_notes: z.string().optional(),
});

export type PerformanceApplicationInput = z.input<
  typeof performanceApplicationSchema
>;
