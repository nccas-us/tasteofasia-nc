import { z } from "zod";

const CONTACT_TOPICS = [
  "General Inquiry",
  "Attending",
  "Vendor Application",
  "Performance Application",
  "Sponsorship",
  "Volunteering",
  "Other",
] as const;

export { CONTACT_TOPICS };

export const contactMessageSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  topic: z.enum(CONTACT_TOPICS).optional(),
  message: z.string().min(1, "Message is required"),
  _honey: z.string().max(0, "Bot detected").optional(),
});

export type ContactMessageInput = z.input<typeof contactMessageSchema>;
