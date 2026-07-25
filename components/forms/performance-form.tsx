"use client";

import { useActionState, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  performanceApplicationSchema,
  PERFORMANCE_CLASSIFICATIONS,
  PERFORMANCE_TIME_SLOTS,
  DISCLOSURE_ITEMS,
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

const selectClass =
  "flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function toArray(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value) return [value];
  return [];
}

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
  const selectedClassifications = toArray(v.performance_classification);

  const strVal = (key: string) =>
    typeof v[key] === "string" ? (v[key] as string) : undefined;

  return (
    <form
      action={formAction}
      className="glass mx-auto max-w-2xl space-y-6 rounded-2xl p-8"
    >
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      {/* Performance Team */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Performance Team
        </legend>

        <FormField
          label="Name of Performance Team"
          error={errors.group_name?.message || serverErrors.group_name?.[0]}
          required
        >
          <Input
            {...register("group_name")}
            name="group_name"
            defaultValue={strVal("group_name")}
            placeholder="Your group or ensemble name"
          />
        </FormField>

        <FormField
          label="Performance Team Introduction"
          hint="Describe your group — history, background, goals, functions…"
          error={errors.group_bio?.message || serverErrors.group_bio?.[0]}
          required
        >
          <Textarea
            {...register("group_bio")}
            name="group_bio"
            defaultValue={strVal("group_bio")}
            placeholder="Tell us about your group"
            rows={4}
          />
        </FormField>
      </fieldset>

      {/* Contact Information */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Contact Information
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Contact's Name"
            error={
              errors.contact_name?.message || serverErrors.contact_name?.[0]
            }
            required
          >
            <Input
              {...register("contact_name")}
              name="contact_name"
              defaultValue={strVal("contact_name")}
              placeholder="Full name"
            />
          </FormField>

          <FormField
            label="Contact's Email"
            error={errors.email?.message || serverErrors.email?.[0]}
            required
          >
            <Input
              {...register("email")}
              name="email"
              type="email"
              defaultValue={strVal("email")}
              placeholder="you@example.com"
            />
          </FormField>
        </div>

        <FormField
          label="Contact's Phone Number"
          error={errors.phone?.message || serverErrors.phone?.[0]}
          required
        >
          <Input
            {...register("phone")}
            name="phone"
            type="tel"
            defaultValue={strVal("phone")}
            placeholder="(555) 123-4567"
          />
        </FormField>
      </fieldset>

      {/* Performance Details */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Performance Details
        </legend>

        <FormField
          label="Performance Classification"
          hint="Select all that apply."
          error={serverErrors.performance_classification?.[0]}
          required
        >
          <div className="space-y-2">
            {PERFORMANCE_CLASSIFICATIONS.map((c) => (
              <label
                key={c}
                className="flex items-center gap-2.5 text-sm text-brand-ink"
              >
                <input
                  type="checkbox"
                  name="performance_classification"
                  value={c}
                  defaultChecked={selectedClassifications.includes(c)}
                  className="size-4 accent-brand-red"
                />
                {c}
              </label>
            ))}
            <div className="flex items-center gap-2.5">
              <Label className="text-sm text-brand-ink">Other:</Label>
              <Input
                name="classification_other"
                defaultValue={strVal("classification_other")}
                placeholder="Describe (optional)"
                className="h-8 flex-1"
              />
            </div>
          </div>
        </FormField>

        <FormField
          label="Performance Title"
          error={
            errors.performance_title?.message ||
            serverErrors.performance_title?.[0]
          }
          required
        >
          <Input
            {...register("performance_title")}
            name="performance_title"
            defaultValue={strVal("performance_title")}
            placeholder="Title of your performance"
          />
        </FormField>

        <FormField
          label="Detailed Description of the Performance"
          hint="The MC will reference this to introduce your performance."
          error={
            errors.performance_description?.message ||
            serverErrors.performance_description?.[0]
          }
          required
        >
          <Textarea
            {...register("performance_description")}
            name="performance_description"
            defaultValue={strVal("performance_description")}
            placeholder="Describe your performance"
            rows={4}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Performance Duration"
            hint="Format mm:ss — no longer than 5:30."
            error={errors.duration?.message || serverErrors.duration?.[0]}
            required
          >
            <Input
              {...register("duration")}
              name="duration"
              defaultValue={strVal("duration")}
              placeholder="e.g. 4:30"
            />
          </FormField>

          <FormField
            label="Number of Performers"
            error={
              errors.performer_count?.message ||
              serverErrors.performer_count?.[0]
            }
            required
          >
            <Input
              {...register("performer_count")}
              name="performer_count"
              type="number"
              min={1}
              max={200}
              defaultValue={strVal("performer_count")}
              placeholder="e.g. 8"
            />
          </FormField>
        </div>

        <FormField
          label="Has this piece been performed before?"
          hint="If yes, please provide the date and the event name."
          error={
            errors.performed_before?.message ||
            serverErrors.performed_before?.[0]
          }
          required
        >
          <Textarea
            {...register("performed_before")}
            name="performed_before"
            defaultValue={strVal("performed_before")}
            placeholder="e.g. Lunar New Year Gala, Feb 2025 — or “No, this is a new piece”"
            rows={2}
          />
        </FormField>

        <FormField
          label="Age Range of Performers"
          hint="Include how many performers are under 18 years old."
          error={errors.age_range?.message || serverErrors.age_range?.[0]}
          required
        >
          <Input
            {...register("age_range")}
            name="age_range"
            defaultValue={strVal("age_range")}
            placeholder="e.g. 12–25, with 4 under 18"
          />
        </FormField>
      </fieldset>

      {/* Scheduling & Logistics */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Scheduling & Logistics
        </legend>

        <FormField
          label="Equipment Needed on Stage"
          hint="e.g. Microphones 2x, Music stands 1x, Chairs 1x, etc. (enter “None” if not applicable)"
          error={
            errors.equipment_needs?.message || serverErrors.equipment_needs?.[0]
          }
          required
        >
          <Textarea
            {...register("equipment_needs")}
            name="equipment_needs"
            defaultValue={strVal("equipment_needs")}
            placeholder="List all equipment you need on stage"
            rows={3}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Preferred Performance Time — First Choice"
            error={serverErrors.preferred_time_first?.[0]}
            required
          >
            <select
              {...register("preferred_time_first")}
              name="preferred_time_first"
              defaultValue={strVal("preferred_time_first") || ""}
              className={selectClass}
            >
              <option value="" disabled>
                Select a time…
              </option>
              {PERFORMANCE_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Preferred Performance Time — Second Choice"
            error={
              errors.preferred_time_second?.message ||
              serverErrors.preferred_time_second?.[0]
            }
            required
          >
            <select
              {...register("preferred_time_second")}
              name="preferred_time_second"
              defaultValue={strVal("preferred_time_second") || ""}
              className={selectClass}
            >
              <option value="" disabled>
                Select a time…
              </option>
              {PERFORMANCE_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField
          label="Performance Website / Video Link"
          hint="For audition review of your performance piece."
          error={serverErrors.video_option?.[0]}
          required
        >
          <div className="space-y-3">
            <label className="flex items-start gap-2.5 text-sm text-brand-ink">
              <input
                type="radio"
                name="video_option"
                value="provide"
                defaultChecked={strVal("video_option") === "provide"}
                className="mt-0.5 size-4 shrink-0 accent-brand-red"
              />
              <span>
                Provide a video link of your performance piece (either on
                YouTube or Cloud). Please ensure the committee has been granted
                permission to access the links.
              </span>
            </label>
            <div className="pl-7">
              <Input
                name="video_links"
                defaultValue={strVal("video_links")}
                placeholder="YouTube, Vimeo, or cloud URL"
              />
              {serverErrors.video_links?.[0] && (
                <p className="mt-1.5 text-xs text-destructive">
                  {serverErrors.video_links[0]}
                </p>
              )}
            </div>
            <label className="flex items-start gap-2.5 text-sm text-brand-ink">
              <input
                type="radio"
                name="video_option"
                value="later"
                defaultChecked={strVal("video_option") === "later"}
                className="mt-0.5 size-4 shrink-0 accent-brand-red"
              />
              <span>I haven&apos;t recorded the video, will submit it later.</span>
            </label>
          </div>
        </FormField>
      </fieldset>

      {/* Disclosures */}
      <fieldset className="space-y-3">
        <legend className="text-lg font-semibold text-brand-ink">
          Group Leader Disclosure
        </legend>
        <p className="text-sm text-muted-foreground">
          You must acknowledge all of the following to submit.
        </p>

        <div className="space-y-3">
          {DISCLOSURE_ITEMS.map((item, i) => (
            <label
              key={i}
              className="flex items-start gap-2.5 text-sm text-brand-ink"
            >
              <input
                type="checkbox"
                name="disclosure"
                value={String(i)}
                defaultChecked={toArray(v.disclosure).includes(String(i))}
                className="mt-0.5 size-4 shrink-0 accent-brand-red"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
        {serverErrors.disclosure_agreed?.[0] && (
          <p className="text-xs text-destructive">
            {serverErrors.disclosure_agreed[0]}
          </p>
        )}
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
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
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
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
