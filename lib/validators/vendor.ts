import { z } from "zod";

export const BOOTH_TYPES = [
  "Food Vendor Booth (10' x 10') - Early Bird: $249 | Standard: $349",
  "Food Vendor Booth (10' x 20') - Early Bird: $488 | Standard: $688",
  "Bazaar/Merchandise/Exhibitor Booth (10' x 10') - Early Bird: $199 | Standard: $299",
  "Bazaar/Merchandise/Exhibitor Booth (10' x 20') - Early Bird: $388 | Standard: $588",
  "Food Truck (10' x 20') - Early Bird: $499 | Standard: $599",
  "Food Truck (Larger than 10' x 20') - Early Bird: $599 | Standard: $699",
] as const;

export const SERVICE_WINDOW_OPTIONS = [
  "Passenger Side",
  "Driver's Side",
  "Back",
  "Either Side",
  "None of these apply to me",
] as const;

export const vendorApplicationSchema = z.object({
  email: z.string().email("Valid email is required"),
  first_last_name: z.string().min(1, "First and last name is required"),
  asian_country: z.string().min(1, "Country is required"),
  main_contact: z.string().min(1, "Main contact person is required"),
  business_name: z.string().min(1, "Vendor/Business/Non-profit name is required"),
  is_nonprofit: z.enum(["Yes", "No"], {
    error: "Please select Yes or No",
  }),
  items_selling: z.string().min(1, "List of items is required"),
  phone: z.string().min(1, "Phone number is required"),
  booth_type: z.enum(BOOTH_TYPES, {
    error: "Please select a booth type",
  }),
  service_window: z.enum(SERVICE_WINDOW_OPTIONS, {
    error: "Please select a service window option",
  }),
  truck_dimensions: z.string().optional(),
  tables: z.coerce.number().int().min(0).max(3).default(0),
  electrical_outlets: z.coerce.number().int().min(0).max(2).default(0),
  chairs: z.coerce.number().int().min(0).max(5).default(0),
  tents: z.coerce.number().int().min(0).max(2).default(0),
  total_balance: z.string().optional(),
  paid: z.enum(["Yes", "No"]).default("No"),
  signature: z.string().min(1, "Signature is required"),
  agreement_name: z.string().min(1, "Please type your name in agreement"),
});

export type VendorApplicationInput = z.input<typeof vendorApplicationSchema>;
