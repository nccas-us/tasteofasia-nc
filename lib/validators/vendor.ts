import { z } from "zod";
import { VENDOR_TYPES } from "@/lib/constants";

export const vendorApplicationSchema = z
  .object({
    business_name: z.string().min(1, "Business name is required"),
    contact_name: z.string().min(1, "Contact name is required"),
    email: z.string().email("Valid email is required"),
    phone: z.string().optional(),
    vendor_type: z.enum(VENDOR_TYPES, {
      error: "Please select a vendor type",
    }),
    cuisine_category: z.string().optional(),
    menu_products: z.string().optional(),
    needs_electricity: z.boolean().default(false),
    needs_tent: z.boolean().default(false),
    is_food_truck: z.boolean().default(false),
    permit_notes: z.string().optional(),
    insurance_notes: z.string().optional(),
    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (["Food", "Dessert", "Beverage"].includes(data.vendor_type)) {
        return !!data.menu_products?.trim();
      }
      return true;
    },
    {
      message: "Menu/products description is required for food vendors",
      path: ["menu_products"],
    }
  );

export type VendorApplicationInput = z.input<typeof vendorApplicationSchema>;
