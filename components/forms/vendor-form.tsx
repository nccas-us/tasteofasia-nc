"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  vendorApplicationSchema,
  type VendorApplicationInput,
} from "@/lib/validators/vendor";
import {
  submitVendorApplication,
  type VendorFormState,
} from "@/lib/actions/vendor";
import { VENDOR_TYPES } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const FOOD_TYPES = ["Food", "Dessert", "Beverage"] as const;

export function VendorForm() {
  const [state, formAction, isPending] = useActionState<
    VendorFormState,
    FormData
  >(submitVendorApplication, { success: false, message: "" });

  const v = state.values ?? {};

  const {
    register,
    watch,
    formState: { errors },
  } = useForm<VendorApplicationInput>({
    resolver: zodResolver(vendorApplicationSchema),
    mode: "onBlur",
  });

  const vendorType = watch("vendor_type");
  const isFoodVendor = FOOD_TYPES.includes(vendorType as (typeof FOOD_TYPES)[number]);

  if (state.success) {
    return (
      <div className="mx-auto max-w-2xl rounded-lg border border-brand-green/30 bg-brand-green/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
        <h3 className="mt-4 text-xl font-semibold text-brand-green">
          Application Submitted!
        </h3>
        <p className="mt-2 text-muted-foreground">{state.message}</p>
      </div>
    );
  }

  const serverErrors = state.errors ?? {};

  return (
    <form action={formAction} className="mx-auto max-w-2xl space-y-6">
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      {/* Business Info */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Business Information
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Business Name"
            error={errors.business_name?.message || serverErrors.business_name?.[0]}
            required
          >
            <Input
              {...register("business_name")}
              name="business_name"
              defaultValue={str(v.business_name)}
              placeholder="Your business name"
            />
          </FormField>

          <FormField
            label="Vendor Type"
            error={errors.vendor_type?.message || serverErrors.vendor_type?.[0]}
            required
          >
            <select
              {...register("vendor_type")}
              name="vendor_type"
              defaultValue={str(v.vendor_type) || ""}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="" disabled>
                Select type…
              </option>
              {VENDOR_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField
          label="Cuisine / Category"
          error={errors.cuisine_category?.message || serverErrors.cuisine_category?.[0]}
        >
          <Input
            {...register("cuisine_category")}
            name="cuisine_category"
            defaultValue={str(v.cuisine_category)}
            placeholder="e.g. Vietnamese, Korean BBQ, Bubble Tea"
          />
        </FormField>

        <FormField
          label={isFoodVendor ? "Menu / Products (required)" : "Menu / Products"}
          error={errors.menu_products?.message || serverErrors.menu_products?.[0]}
          required={isFoodVendor}
        >
          <Textarea
            {...register("menu_products")}
            name="menu_products"
            defaultValue={str(v.menu_products)}
            placeholder="Describe the items you plan to sell"
            rows={3}
          />
        </FormField>
      </fieldset>

      {/* Contact Info */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Contact Information
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Contact Name"
            error={errors.contact_name?.message || serverErrors.contact_name?.[0]}
            required
          >
            <Input
              {...register("contact_name")}
              name="contact_name"
              defaultValue={str(v.contact_name)}
              placeholder="Full name"
            />
          </FormField>

          <FormField
            label="Email"
            error={errors.email?.message || serverErrors.email?.[0]}
            required
          >
            <Input
              {...register("email")}
              name="email"
              type="email"
              defaultValue={str(v.email)}
              placeholder="you@example.com"
            />
          </FormField>
        </div>

        <FormField
          label="Phone"
          error={errors.phone?.message || serverErrors.phone?.[0]}
        >
          <Input
            {...register("phone")}
            name="phone"
            type="tel"
            defaultValue={str(v.phone)}
            placeholder="(optional)"
          />
        </FormField>
      </fieldset>

      {/* Setup & Logistics */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Setup & Logistics
        </legend>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              {...register("needs_electricity")}
              name="needs_electricity"
              defaultChecked={v.needs_electricity === true}
              className="h-4 w-4 rounded border-input accent-brand-red"
            />
            Needs electricity
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              {...register("needs_tent")}
              name="needs_tent"
              defaultChecked={v.needs_tent === true}
              className="h-4 w-4 rounded border-input accent-brand-red"
            />
            Needs tent/canopy
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              {...register("is_food_truck")}
              name="is_food_truck"
              defaultChecked={v.is_food_truck === true}
              className="h-4 w-4 rounded border-input accent-brand-red"
            />
            Food truck
          </label>
        </div>

        <FormField
          label="Permit / License Notes"
          error={errors.permit_notes?.message || serverErrors.permit_notes?.[0]}
        >
          <Textarea
            {...register("permit_notes")}
            name="permit_notes"
            defaultValue={str(v.permit_notes)}
            placeholder="Any relevant permits or licenses (optional)"
            rows={2}
          />
        </FormField>

        <FormField
          label="Insurance Notes"
          error={errors.insurance_notes?.message || serverErrors.insurance_notes?.[0]}
        >
          <Textarea
            {...register("insurance_notes")}
            name="insurance_notes"
            defaultValue={str(v.insurance_notes)}
            placeholder="Liability insurance details (optional)"
            rows={2}
          />
        </FormField>

        <FormField
          label="Additional Notes"
          error={errors.notes?.message || serverErrors.notes?.[0]}
        >
          <Textarea
            {...register("notes")}
            name="notes"
            defaultValue={str(v.notes)}
            placeholder="Anything else we should know? (optional)"
            rows={2}
          />
        </FormField>
      </fieldset>

      <div className="rounded-lg border border-brand-gold/30 bg-brand-gold/5 p-4 text-sm text-muted-foreground">
        Submitting an application does not guarantee acceptance. Our team will
        review your application and contact you by email.
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-brand-red text-white hover:bg-brand-red/90"
      >
        {isPending ? "Submitting…" : "Submit Application"}
      </Button>
    </form>
  );
}

function str(val: string | boolean | undefined): string {
  if (typeof val === "string") return val;
  return "";
}

function FormField({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>
        {label}
        {required && <span className="ml-0.5 text-destructive">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
