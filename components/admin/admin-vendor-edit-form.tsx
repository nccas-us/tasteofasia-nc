"use client";

import { useActionState } from "react";
import {
  adminUpdateVendor,
  type AdminEditState,
} from "@/lib/actions/admin";
import {
  BOOTH_TYPES,
  SERVICE_WINDOW_OPTIONS,
} from "@/lib/validators/vendor";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AdminVendorEditForm({ vendor }: { vendor: any }) {
  const [state, formAction, isPending] = useActionState<
    AdminEditState,
    FormData
  >(adminUpdateVendor, { success: false, message: "" });

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={vendor.id} />

      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Contact & Business Info
        </legend>

        <Field label="Email">
          <Input name="email" type="email" defaultValue={vendor.email} />
        </Field>
        <Field label="First and Last Name">
          <Input name="first_last_name" defaultValue={vendor.first_last_name} />
        </Field>
        <Field label="Asian Country">
          <Input name="asian_country" defaultValue={vendor.asian_country} />
        </Field>
        <Field label="Main Contact">
          <Input name="main_contact" defaultValue={vendor.main_contact} />
        </Field>
        <Field label="Business Name">
          <Input name="business_name" defaultValue={vendor.business_name} />
        </Field>
        <Field label="Non-profit">
          <div className="flex gap-6">
            {["Yes", "No"].map((v) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="is_nonprofit"
                  value={v}
                  defaultChecked={vendor.is_nonprofit === v}
                  className="h-4 w-4 accent-brand-red"
                />
                {v}
              </label>
            ))}
          </div>
        </Field>
        <Field label="Items Selling">
          <Textarea name="items_selling" defaultValue={vendor.items_selling} rows={4} />
        </Field>
        <Field label="Phone">
          <Input name="phone" type="tel" defaultValue={vendor.phone} />
        </Field>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Booth Selection
        </legend>

        <Field label="Booth Type">
          <div className="space-y-2">
            {BOOTH_TYPES.map((type) => (
              <label key={type} className="flex items-start gap-2 text-sm">
                <input
                  type="radio"
                  name="booth_type"
                  value={type}
                  defaultChecked={vendor.booth_type === type}
                  className="mt-0.5 h-4 w-4 accent-brand-red"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </Field>

        <Field label="Service Window">
          <div className="space-y-2">
            {SERVICE_WINDOW_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="service_window"
                  value={opt}
                  defaultChecked={vendor.service_window === opt}
                  className="h-4 w-4 accent-brand-red"
                />
                {opt}
              </label>
            ))}
          </div>
        </Field>

        <Field label="Truck Dimensions">
          <Textarea name="truck_dimensions" defaultValue={vendor.truck_dimensions ?? ""} rows={2} />
        </Field>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Equipment Rental
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Tables">
            <SelectNum name="tables" max={3} defaultValue={vendor.tables} />
          </Field>
          <Field label="Electrical Outlets">
            <SelectNum name="electrical_outlets" max={2} defaultValue={vendor.electrical_outlets} />
          </Field>
          <Field label="Chairs">
            <SelectNum name="chairs" max={5} defaultValue={vendor.chairs} />
          </Field>
          <Field label="Tents">
            <SelectNum name="tents" max={2} defaultValue={vendor.tents} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Payment Information
        </legend>
        <Field label="Total Balance">
          <Input name="total_balance" defaultValue={vendor.total_balance || ""} placeholder="e.g. $249.00" />
        </Field>
        <div className="flex items-center gap-2">
          <input type="hidden" name="paid" value="No" />
          <Checkbox
            name="paid"
            value="Yes"
            defaultChecked={vendor.paid === "Yes"}
          />
          <Label htmlFor="paid">Paid</Label>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Signature
        </legend>
        <Field label="Signature Date">
          <Input name="signature" defaultValue={vendor.signature} />
        </Field>
        <Field label="Agreement Name">
          <Input name="agreement_name" defaultValue={vendor.agreement_name} />
        </Field>
      </fieldset>

      <Button
        type="submit"
        disabled={isPending}
        className="bg-brand-red text-white hover:bg-brand-red/90"
      >
        {isPending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function SelectNum({
  name,
  max,
  defaultValue,
}: {
  name: string;
  max: number;
  defaultValue: number;
}) {
  return (
    <select
      name={name}
      defaultValue={defaultValue ?? 0}
      className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {Array.from({ length: max + 1 }, (_, n) => (
        <option key={n} value={n}>
          {n}
        </option>
      ))}
    </select>
  );
}
