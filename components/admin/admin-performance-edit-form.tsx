"use client";

import { useActionState } from "react";
import {
  adminUpdatePerformance,
  type AdminEditState,
} from "@/lib/actions/admin";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AdminPerformanceEditForm({ perf }: { perf: any }) {
  const [state, formAction, isPending] = useActionState<
    AdminEditState,
    FormData
  >(adminUpdatePerformance, { success: false, message: "" });

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={perf.id} />

      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      <Field label="Performance Team">
        <Input name="group_name" defaultValue={perf.group_name} />
      </Field>
      <Field label="Team Introduction">
        <Textarea name="group_bio" defaultValue={perf.group_bio ?? ""} rows={4} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Contact Name">
          <Input name="contact_name" defaultValue={perf.contact_name} />
        </Field>
        <Field label="Email">
          <Input name="email" type="email" defaultValue={perf.email} />
        </Field>
      </div>
      <Field label="Phone">
        <Input name="phone" type="tel" defaultValue={perf.phone ?? ""} />
      </Field>
      <Field label="Classification">
        <Input name="performance_type" defaultValue={perf.performance_type ?? ""} />
      </Field>
      <Field label="Performance Title">
        <Input name="performance_title" defaultValue={perf.performance_title ?? ""} />
      </Field>
      <Field label="Performance Description">
        <Textarea name="performance_description" defaultValue={perf.performance_description ?? ""} rows={4} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Duration (mm:ss)">
          <Input name="duration" defaultValue={perf.duration ?? ""} />
        </Field>
        <Field label="Number of Performers">
          <Input name="performer_count" type="number" defaultValue={perf.performer_count ?? ""} />
        </Field>
      </div>
      <Field label="Performed Before?">
        <Textarea name="performed_before" defaultValue={perf.performed_before ?? ""} rows={2} />
      </Field>
      <Field label="Age Range / Under 18">
        <Input name="age_range" defaultValue={perf.age_range ?? ""} />
      </Field>
      <Field label="Equipment Needed">
        <Textarea name="equipment_needs" defaultValue={perf.equipment_needs ?? ""} rows={3} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Preferred Time (1st Choice)">
          <Input name="preferred_time_first" defaultValue={perf.preferred_time_first ?? ""} />
        </Field>
        <Field label="Preferred Time (2nd Choice)">
          <Input name="preferred_time_second" defaultValue={perf.preferred_time_second ?? ""} />
        </Field>
      </div>
      <Field label="1:30pm Cultural Parade">
        <select
          name="parade_participation"
          defaultValue={perf.parade_participation ?? ""}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">—</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </Field>
      <Field label="Website / Video Link">
        <Textarea name="video_links" defaultValue={perf.video_links ?? ""} rows={2} />
      </Field>
      <Field label="Video Pending">
        <label className="flex items-center gap-2.5 text-sm text-brand-ink">
          <input
            type="checkbox"
            name="video_pending"
            value="true"
            defaultChecked={!!perf.video_pending}
            className="size-4 accent-brand-red"
          />
          Applicant will submit video later
        </label>
      </Field>
      <Field label="Disclosures Agreed">
        <label className="flex items-center gap-2.5 text-sm text-brand-ink">
          <input
            type="checkbox"
            name="disclosure_agreed"
            value="true"
            defaultChecked={!!perf.disclosure_agreed}
            className="size-4 accent-brand-red"
          />
          Group leader acknowledged all disclosures
        </label>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Waiver Signed By">
          <Input name="waiver_agreement_name" defaultValue={perf.waiver_agreement_name ?? ""} />
        </Field>
        <Field label="Waiver Signed Date">
          <Input name="waiver_signed_date" defaultValue={perf.waiver_signed_date ?? ""} />
        </Field>
      </div>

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
