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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CheckCircle2, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import {
  PERFORMER_WAIVER_TITLE,
  PERFORMER_WAIVER_INTRO,
  PERFORMER_WAIVER_PARAGRAPHS,
  PERFORMER_WAIVER_CERTIFICATION,
  PERFORMER_WAIVER_MINOR_NOTICE,
} from "@/content/performer-waiver";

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

  // Values echoed back by the server action on a failed submit, used to
  // repopulate the fields so the user doesn't lose their input.
  const v = state.values ?? {};

  // React resets an uncontrolled form after every form action, so on a failed
  // submit we remount the fields via this key to re-apply their defaultValue
  // from `v`. Remounting also avoids the Base UI warning about a defaultValue
  // changing on an already-mounted input. Bump the key whenever a new server
  // response arrives (adjusting state during render, per React docs).
  const [prevState, setPrevState] = useState(state);
  const [formKey, setFormKey] = useState(0);
  if (prevState !== state) {
    setPrevState(state);
    setFormKey((k) => k + 1);
  }

  const initialName =
    typeof v.waiver_agreement_name === "string" ? v.waiver_agreement_name : "";
  const initialDate =
    typeof v.waiver_signed_date === "string" && v.waiver_signed_date
      ? new Date(v.waiver_signed_date)
      : undefined;

  const [waiverOpen, setWaiverOpen] = useState(false);
  const [waiverAgreed, setWaiverAgreed] = useState(!!initialName);
  const [waiverSignatureDate, setWaiverSignatureDate] = useState<
    Date | undefined
  >(initialDate);
  const [waiverAgreementName, setWaiverAgreementName] = useState(initialName);
  const [waiverError, setWaiverError] = useState("");

  // Tracks the team name so the waiver can attribute the signature to it.
  const [groupName, setGroupName] = useState(() =>
    typeof v.group_name === "string" ? v.group_name : ""
  );

  const {
    register,
    formState: { errors },
  } = useForm<PerformanceApplicationInput>({
    resolver: zodResolver(performanceApplicationSchema),
    mode: "onBlur",
  });
  const groupNameField = register("group_name");

  function handleWaiverAgree() {
    if (!waiverAgreementName.trim()) {
      setWaiverError("Please type your name to sign.");
      return;
    }
    if (!waiverSignatureDate) {
      setWaiverError("Please select a date.");
      return;
    }
    setWaiverError("");
    setWaiverAgreed(true);
    setWaiverOpen(false);
  }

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
      key={formKey}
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
            {...groupNameField}
            name="group_name"
            defaultValue={strVal("group_name")}
            placeholder="Your group or ensemble name"
            onChange={(e) => {
              groupNameField.onChange(e);
              setGroupName(e.target.value);
            }}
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

      {/* Cultural Parade */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Cultural Parade
        </legend>

        <FormField
          label="Will your team participate in the 1:30pm Cultural Parade?"
          error={serverErrors.parade_participation?.[0]}
          required
        >
          <div className="space-y-2">
            {["Yes", "No"].map((option) => (
              <label
                key={option}
                className="flex items-center gap-2.5 text-sm text-brand-ink"
              >
                <input
                  type="radio"
                  name="parade_participation"
                  value={option}
                  defaultChecked={strVal("parade_participation") === option}
                  className="size-4 accent-brand-red"
                />
                {option}
              </label>
            ))}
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

      {/* Waiver & Release of Liability */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Waiver and Release of Liability
        </legend>

        {/* Hidden fields carry the signature into the form submission */}
        <input
          type="hidden"
          name="waiver_agreement_name"
          value={waiverAgreed ? waiverAgreementName : ""}
        />
        <input
          type="hidden"
          name="waiver_signed_date"
          value={
            waiverAgreed && waiverSignatureDate
              ? format(waiverSignatureDate, "MM/dd/yyyy")
              : ""
          }
        />

        {waiverAgreed ? (
          <div className="rounded-lg border border-brand-green/30 bg-brand-green/5 p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-green" />
              <span className="text-sm font-medium text-brand-green">
                Waiver signed and agreed
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Signed by: {waiverAgreementName}
            </p>
            <p className="text-xs text-muted-foreground">
              Date:{" "}
              {waiverSignatureDate
                ? format(waiverSignatureDate, "MM/dd/yyyy")
                : ""}
            </p>
            <button
              type="button"
              onClick={() => setWaiverOpen(true)}
              className="mt-2 text-xs text-brand-red underline"
            >
              Review & update
            </button>
          </div>
        ) : (
          <div className="rounded-lg border border-brand-gold/30 bg-brand-gold/5 p-4 text-center">
            <p className="mb-3 text-sm text-muted-foreground">
              You must read and sign the Waiver and Release of Liability before
              submitting your application.
            </p>
            <Button
              type="button"
              variant="outline"
              className="border-brand-red text-brand-red hover:bg-brand-red/5"
              onClick={() => setWaiverOpen(true)}
            >
              Read &amp; Sign Waiver
            </Button>
            {(serverErrors.waiver_agreement_name ||
              serverErrors.waiver_signed_date) && (
              <p className="mt-2 text-xs text-destructive">
                Please read and sign the waiver before submitting.
              </p>
            )}
          </div>
        )}

        <Dialog open={waiverOpen} onOpenChange={setWaiverOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto bg-white sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl text-brand-red">
                {PERFORMER_WAIVER_TITLE}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-3 text-sm">
              {PERFORMER_WAIVER_INTRO.map((line, i) => (
                <p key={i} className="text-muted-foreground">
                  {line}
                </p>
              ))}

              <ul className="list-disc space-y-2 pl-5">
                {PERFORMER_WAIVER_PARAGRAPHS.map((para, i) => (
                  <li key={i} className="text-muted-foreground">
                    {para}
                  </li>
                ))}
              </ul>

              <div className="rounded-lg border border-brand-red/20 bg-brand-red/5 p-4">
                <p className="font-semibold text-brand-ink">
                  {groupName.trim() && (
                    <>ON BEHALF OF “{groupName.trim()}”, </>
                  )}
                  {PERFORMER_WAIVER_CERTIFICATION}
                </p>
              </div>

              <p className="text-xs text-muted-foreground">
                {PERFORMER_WAIVER_MINOR_NOTICE}
              </p>

              {/* Signature fields */}
              <div className="space-y-4 border-t pt-4">
                <div className="space-y-1.5">
                  <Label>
                    <span className="text-destructive">*</span>{" "}
                    Please type your name to sign
                  </Label>
                  <Input
                    value={waiverAgreementName}
                    onChange={(e) => setWaiverAgreementName(e.target.value)}
                    placeholder="Type your full name (parent/guardian if under 18)"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    <span className="text-destructive">*</span> Signature Date
                  </Label>
                  <Popover>
                    <PopoverTrigger
                      className={`flex h-9 w-full items-center justify-start rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs ${
                        !waiverSignatureDate ? "text-muted-foreground" : ""
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {waiverSignatureDate
                        ? format(waiverSignatureDate, "MM/dd/yyyy")
                        : "Select date"}
                    </PopoverTrigger>
                    <PopoverContent className="w-auto bg-white p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={waiverSignatureDate}
                        onSelect={setWaiverSignatureDate}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {waiverError && (
                  <p className="text-xs text-destructive">{waiverError}</p>
                )}

                <Button
                  type="button"
                  onClick={handleWaiverAgree}
                  className="w-full bg-brand-red text-white hover:bg-brand-red/90"
                >
                  I Agree — Sign Waiver
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </fieldset>

      <div className="rounded-lg border border-brand-gold/30 bg-brand-gold/5 p-4 text-sm text-muted-foreground">
        Submitting an application does not guarantee a performance slot. Our team
        will review your application and contact you by email.
      </div>

      <Button
        type="submit"
        disabled={isPending || !waiverAgreed}
        className="w-full bg-brand-red text-white hover:bg-brand-red/90 disabled:opacity-50"
      >
        {isPending ? "Submitting…" : "Submit Application"}
      </Button>
      {!waiverAgreed && (
        <p className="text-center text-xs text-muted-foreground">
          Please read and sign the Waiver and Release of Liability above before
          submitting.
        </p>
      )}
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
        {required && <span className="mr-0.5 text-destructive">*</span>}
        {label}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
