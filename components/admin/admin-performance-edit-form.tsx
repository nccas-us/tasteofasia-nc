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

      <Field label="Group Name">
        <Input name="group_name" defaultValue={perf.group_name} />
      </Field>
      <Field label="Performance Type">
        <Input name="performance_type" defaultValue={perf.performance_type} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Number of Performers">
          <Input name="performer_count" type="number" defaultValue={perf.performer_count ?? ""} />
        </Field>
        <Field label="Duration (minutes)">
          <Input name="duration_minutes" type="number" defaultValue={perf.duration_minutes ?? ""} />
        </Field>
      </div>
      <Field label="Group Bio">
        <Textarea name="group_bio" defaultValue={perf.group_bio ?? ""} rows={4} />
      </Field>
      <Field label="Video Links">
        <Textarea name="video_links" defaultValue={perf.video_links ?? ""} rows={2} />
      </Field>
      <Field label="Contact Name">
        <Input name="contact_name" defaultValue={perf.contact_name} />
      </Field>
      <Field label="Email">
        <Input name="email" type="email" defaultValue={perf.email} />
      </Field>
      <Field label="Phone">
        <Input name="phone" type="tel" defaultValue={perf.phone ?? ""} />
      </Field>
      <Field label="Audio Needs">
        <Textarea name="audio_needs" defaultValue={perf.audio_needs ?? ""} rows={2} />
      </Field>
      <Field label="Setup Notes">
        <Textarea name="setup_notes" defaultValue={perf.setup_notes ?? ""} rows={2} />
      </Field>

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
