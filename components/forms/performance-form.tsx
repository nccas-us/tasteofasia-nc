"use client";

import { useActionState, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  performanceApplicationSchema,
  PERFORMANCE_TYPES,
  type PerformanceApplicationInput,
} from "@/lib/validators/performance";
import {
  submitPerformanceApplication,
  type PerformanceFormState,
} from "@/lib/actions/performance";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function PerformanceForm() {
  const [state, formAction, isPending] = useActionState<
    PerformanceFormState,
    FormData
  >(submitPerformanceApplication, { success: false, message: "" });

  // Freeze at mount: uncontrolled inputs keep their DOM values across failed
  // submits, and Base UI warns if defaultValue changes after initialization.
  const [v] = useState(() => state.values ?? {});

  const {
    register,
    formState: { errors },
  } = useForm<PerformanceApplicationInput>({
    resolver: zodResolver(performanceApplicationSchema),
    mode: "onBlur",
  });

  if (state.success) {
    return (
      <div className="glass mx-auto max-w-2xl rounded-2xl border-brand-green/30 p-8 text-center">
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
    <form action={formAction} className="glass mx-auto max-w-2xl space-y-6 rounded-2xl p-8">
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      {/* Group Info */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Group Information
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Group Name"
            error={errors.group_name?.message || serverErrors.group_name?.[0]}
            required
          >
            <Input
              {...register("group_name")}
              name="group_name"
              defaultValue={v.group_name}
              placeholder="Your group or ensemble name"
            />
          </FormField>

          <FormField
            label="Performance Type"
            error={
              errors.performance_type?.message ||
              serverErrors.performance_type?.[0]
            }
            required
          >
            <select
              {...register("performance_type")}
              name="performance_type"
              defaultValue={v.performance_type || ""}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="" disabled>
                Select type…
              </option>
              {PERFORMANCE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Number of Performers"
            error={
              errors.performer_count?.message ||
              serverErrors.performer_count?.[0]
            }
          >
            <Input
              {...register("performer_count")}
              name="performer_count"
              type="number"
              min={1}
              max={100}
              defaultValue={v.performer_count}
              placeholder="e.g. 8"
            />
          </FormField>

          <FormField
            label="Duration Requested (minutes)"
            error={
              errors.duration_minutes?.message ||
              serverErrors.duration_minutes?.[0]
            }
          >
            <Input
              {...register("duration_minutes")}
              name="duration_minutes"
              type="number"
              min={1}
              max={60}
              defaultValue={v.duration_minutes}
              placeholder="e.g. 15"
            />
          </FormField>
        </div>

        <FormField
          label="Short Group Bio"
          error={errors.group_bio?.message || serverErrors.group_bio?.[0]}
        >
          <Textarea
            {...register("group_bio")}
            name="group_bio"
            defaultValue={v.group_bio}
            placeholder="Tell us about your group and what you'll perform"
            rows={3}
          />
        </FormField>

        <FormField
          label="Prior Performance / Video Links"
          error={errors.video_links?.message || serverErrors.video_links?.[0]}
        >
          <Textarea
            {...register("video_links")}
            name="video_links"
            defaultValue={v.video_links}
            placeholder="YouTube or social media links (optional)"
            rows={2}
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
            error={
              errors.contact_name?.message || serverErrors.contact_name?.[0]
            }
            required
          >
            <Input
              {...register("contact_name")}
              name="contact_name"
              defaultValue={v.contact_name}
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
              defaultValue={v.email}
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
            defaultValue={v.phone}
            placeholder="(optional)"
          />
        </FormField>
      </fieldset>

      {/* Setup & Technical */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Setup & Technical Needs
        </legend>

        <FormField
          label="Audio / Music Needs"
          error={errors.audio_needs?.message || serverErrors.audio_needs?.[0]}
        >
          <Textarea
            {...register("audio_needs")}
            name="audio_needs"
            defaultValue={v.audio_needs}
            placeholder="e.g. speakers, microphones, music playback (optional)"
            rows={2}
          />
        </FormField>

        <FormField
          label="Setup Notes"
          error={errors.setup_notes?.message || serverErrors.setup_notes?.[0]}
        >
          <Textarea
            {...register("setup_notes")}
            name="setup_notes"
            defaultValue={v.setup_notes}
            placeholder="Stage space, props, or other setup requirements (optional)"
            rows={2}
          />
        </FormField>
      </fieldset>

      <div className="rounded-lg border border-brand-gold/30 bg-brand-gold/5 p-4 text-sm text-muted-foreground">
        Submitting an application does not guarantee a performance slot. Our team
        will review your application and contact you by email.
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
    <div className={error ? "space-y-1.5 field-error" : "space-y-1.5"}>
      <Label>
        {label}
        {required && <span className="ml-0.5 text-destructive">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
