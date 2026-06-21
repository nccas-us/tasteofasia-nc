"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  vendorApplicationSchema,
  BOOTH_TYPES,
  SERVICE_WINDOW_OPTIONS,
  type VendorApplicationInput,
} from "@/lib/validators/vendor";
import {
  submitVendorApplication,
  type VendorFormState,
} from "@/lib/actions/vendor";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const WAIVER_TEXT = `I AM VOLUNTARILY PARTICIPATING in the Taste of Asia event. I understand and acknowledge the risks involved and agree to release, hold harmless, and indemnify the event organizers, sponsors, and volunteers from any claims, damages, or liabilities arising from my participation.`;

export function VendorForm() {
  const [state, formAction, isPending] = useActionState<
    VendorFormState,
    FormData
  >(submitVendorApplication, { success: false, message: "" });

  const v = state.values ?? {};

  const {
    register,
    formState: { errors },
  } = useForm<VendorApplicationInput>({
    resolver: zodResolver(vendorApplicationSchema),
    mode: "onBlur",
  });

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

      {/* Contact & Business Info */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Contact & Business Information
        </legend>

        <FormField
          label="Email Address"
          error={errors.email?.message || serverErrors.email?.[0]}
          required
          hint="Please be accurate and check your emails — this is our main contact method."
        >
          <Input
            {...register("email")}
            name="email"
            type="email"
            defaultValue={v.email}
            placeholder="you@example.com"
          />
        </FormField>

        <FormField
          label="First Name and Last Name"
          error={errors.first_last_name?.message || serverErrors.first_last_name?.[0]}
          required
        >
          <Input
            {...register("first_last_name")}
            name="first_last_name"
            defaultValue={v.first_last_name}
            placeholder="Your full name"
          />
        </FormField>

        <FormField
          label="Which ASIAN COUNTRY do you represent?"
          error={errors.asian_country?.message || serverErrors.asian_country?.[0]}
          required
        >
          <Input
            {...register("asian_country")}
            name="asian_country"
            defaultValue={v.asian_country}
            placeholder="e.g. Vietnam, Korea, Japan"
          />
        </FormField>

        <FormField
          label="Who is the MAIN CONTACT person?"
          error={errors.main_contact?.message || serverErrors.main_contact?.[0]}
          required
        >
          <Input
            {...register("main_contact")}
            name="main_contact"
            defaultValue={v.main_contact}
            placeholder="Main contact person"
          />
        </FormField>

        <FormField
          label="What is your Vendor/Business/Non-profit name?"
          error={errors.business_name?.message || serverErrors.business_name?.[0]}
          required
        >
          <Input
            {...register("business_name")}
            name="business_name"
            defaultValue={v.business_name}
            placeholder="Business or organization name"
          />
        </FormField>

        <FormField
          label="Are you a Non-profit organization?"
          error={errors.is_nonprofit?.message || serverErrors.is_nonprofit?.[0]}
          required
        >
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                {...register("is_nonprofit")}
                name="is_nonprofit"
                value="Yes"
                defaultChecked={v.is_nonprofit === "Yes"}
                className="h-4 w-4 accent-brand-red"
              />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                {...register("is_nonprofit")}
                name="is_nonprofit"
                value="No"
                defaultChecked={v.is_nonprofit === "No"}
                className="h-4 w-4 accent-brand-red"
              />
              No
            </label>
          </div>
        </FormField>

        <FormField
          label="List all the items you plan on selling"
          error={errors.items_selling?.message || serverErrors.items_selling?.[0]}
          required
          hint="No items may be added without permission."
        >
          <Textarea
            {...register("items_selling")}
            name="items_selling"
            defaultValue={v.items_selling}
            placeholder="List all items you plan to sell"
            rows={4}
          />
        </FormField>

        <FormField
          label="What is the best phone number to reach you?"
          error={errors.phone?.message || serverErrors.phone?.[0]}
          required
        >
          <Input
            {...register("phone")}
            name="phone"
            type="tel"
            defaultValue={v.phone}
            placeholder="(555) 123-4567"
          />
        </FormField>
      </fieldset>

      {/* Booth Selection */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Booth Selection
        </legend>

        <FormField
          label="Booth Type"
          error={errors.booth_type?.message || serverErrors.booth_type?.[0]}
          required
        >
          <div className="space-y-2">
            {BOOTH_TYPES.map((type) => (
              <label key={type} className="flex items-start gap-2 text-sm">
                <input
                  type="radio"
                  {...register("booth_type")}
                  name="booth_type"
                  value={type}
                  defaultChecked={v.booth_type === type}
                  className="mt-0.5 h-4 w-4 accent-brand-red"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </FormField>

        <FormField
          label="If you are a truck or trailer, what side is your service window on?"
          error={errors.service_window?.message || serverErrors.service_window?.[0]}
          required
        >
          <div className="space-y-2">
            {SERVICE_WINDOW_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  {...register("service_window")}
                  name="service_window"
                  value={opt}
                  defaultChecked={v.service_window === opt}
                  className="h-4 w-4 accent-brand-red"
                />
                {opt}
              </label>
            ))}
          </div>
        </FormField>

        <FormField
          label="If you are a food truck/trailer, what are the EXACT dimensions of your full setup?"
          error={errors.truck_dimensions?.message || serverErrors.truck_dimensions?.[0]}
        >
          <Textarea
            {...register("truck_dimensions")}
            name="truck_dimensions"
            defaultValue={v.truck_dimensions}
            placeholder="e.g. 10' x 20' truck with 5' awning on passenger side"
            rows={2}
          />
        </FormField>
      </fieldset>

      {/* Equipment Rental */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Equipment Rental
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Tables — $25 each"
            error={errors.tables?.message || serverErrors.tables?.[0]}
          >
            <select
              {...register("tables")}
              name="tables"
              defaultValue={v.tables || "0"}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </FormField>

          <FormField
            label="110V AC Electrical Outlet — $80 each"
            error={errors.electrical_outlets?.message || serverErrors.electrical_outlets?.[0]}
          >
            <select
              {...register("electrical_outlets")}
              name="electrical_outlets"
              defaultValue={v.electrical_outlets || "0"}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Chairs — $10 each"
            error={errors.chairs?.message || serverErrors.chairs?.[0]}
          >
            <select
              {...register("chairs")}
              name="chairs"
              defaultValue={v.chairs || "0"}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Tents — $80 each"
            error={errors.tents?.message || serverErrors.tents?.[0]}
          >
            <select
              {...register("tents")}
              name="tents"
              defaultValue={v.tents || "0"}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* Waiver & Signature */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Waiver & Release Agreement
        </legend>

        <div className="rounded-lg border border-brand-gold/30 bg-brand-gold/5 p-4 text-sm text-muted-foreground whitespace-pre-line">
          {WAIVER_TEXT}
        </div>

        <FormField
          label="Applicant Electronic Signature and Date"
          error={errors.signature?.message || serverErrors.signature?.[0]}
          required
        >
          <Input
            {...register("signature")}
            name="signature"
            defaultValue={v.signature}
            placeholder="Your full name and today's date"
          />
        </FormField>

        <FormField
          label="Please type your name in agreement"
          error={errors.agreement_name?.message || serverErrors.agreement_name?.[0]}
          required
        >
          <Input
            {...register("agreement_name")}
            name="agreement_name"
            defaultValue={v.agreement_name}
            placeholder="Type your full name"
          />
        </FormField>
      </fieldset>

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

function FormField({
  label,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>
        {label}
        {required && <span className="ml-0.5 text-destructive">*</span>}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
