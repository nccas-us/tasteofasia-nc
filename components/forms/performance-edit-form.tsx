"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  PERFORMANCE_CLASSIFICATIONS,
  PERFORMANCE_TIME_SLOTS,
  DISCLOSURE_ITEMS,
} from "@/lib/validators/performance";
import {
  updatePerformanceApplication,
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

const KNOWN_CLASSIFICATIONS = new Set<string>(PERFORMANCE_CLASSIFICATIONS);

function splitClassifications(typeStr: string) {
  const parts = typeStr
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return {
    known: parts.filter((p) => KNOWN_CLASSIFICATIONS.has(p)),
    other: parts.filter((p) => !KNOWN_CLASSIFICATIONS.has(p)).join(", "),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PerformanceEditForm({ application }: { application: any }) {
  const [state, formAction, isPending] = useActionState<
    PerformanceFormState,
    FormData
  >(updatePerformanceApplication, { success: false, message: "" });

  const a = application;

  // Values echoed back by the server action on a failed submit, used to
  // repopulate the fields so the user doesn't lose their edits.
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

  // String default: prefer a failed-submit value, then the stored record.
  const strVal = (key: string): string => {
    const fromV = v[key];
    if (typeof fromV === "string") return fromV;
    if (a[key] !== null && a[key] !== undefined) return String(a[key]);
    return "";
  };

  const toArray = (value: string | string[] | undefined): string[] => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string" && value) return [value];
    return [];
  };

  const derived = splitClassifications(
    typeof a.performance_type === "string" ? a.performance_type : ""
  );
  const initialClassifications = v.performance_classification
    ? toArray(v.performance_classification)
    : derived.known;
  const initialOther =
    typeof v.classification_other === "string"
      ? v.classification_other
      : derived.other;

  const initialVideoOption =
    typeof v.video_option === "string"
      ? v.video_option
      : a.video_pending
        ? "later"
        : "provide";

  const initialDisclosures = v.disclosure
    ? toArray(v.disclosure)
    : a.disclosure_agreed
      ? DISCLOSURE_ITEMS.map((_, i) => String(i))
      : [];

  const initialWaiverName =
    typeof v.waiver_agreement_name === "string"
      ? v.waiver_agreement_name
      : a.waiver_agreement_name || "";
  const initialWaiverDateStr =
    typeof v.waiver_signed_date === "string"
      ? v.waiver_signed_date
      : a.waiver_signed_date || "";

  const [waiverOpen, setWaiverOpen] = useState(false);
  const [waiverAgreed, setWaiverAgreed] = useState(!!initialWaiverName);
  const [waiverSignatureDate, setWaiverSignatureDate] = useState<
    Date | undefined
  >(initialWaiverDateStr ? new Date(initialWaiverDateStr) : undefined);
  const [waiverAgreementName, setWaiverAgreementName] =
    useState(initialWaiverName);
  const [waiverError, setWaiverError] = useState("");

  // Tracks the team name so the waiver can attribute the signature to it.
  const [groupName, setGroupName] = useState(() => strVal("group_name"));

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
      <div className="mx-auto max-w-2xl rounded-lg border border-brand-green/30 bg-brand-green/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
        <h3 className="mt-4 text-xl font-semibold text-brand-green">
          Application Updated!
        </h3>
        <p className="mt-2 text-muted-foreground">{state.message}</p>
        <Link
          href="/my-application/view"
          className="mt-4 inline-block text-sm text-brand-red underline"
        >
          Back to My Applications
        </Link>
      </div>
    );
  }

  const serverErrors = state.errors ?? {};

  return (
    <form
      key={formKey}
      action={formAction}
      className="mx-auto max-w-2xl space-y-6 rounded-2xl"
    >
      <input type="hidden" name="application_id" value={a.id} />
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
          error={serverErrors.group_name?.[0]}
          required
        >
          <Input
            name="group_name"
            defaultValue={strVal("group_name")}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </FormField>

        <FormField
          label="Performance Team Introduction"
          hint="Describe your group — history, background, goals, functions…"
          error={serverErrors.group_bio?.[0]}
          required
        >
          <Textarea
            name="group_bio"
            defaultValue={strVal("group_bio")}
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
            error={serverErrors.contact_name?.[0]}
            required
          >
            <Input
              name="contact_name"
              defaultValue={strVal("contact_name")}
            />
          </FormField>

          <FormField
            label="Contact's Email"
            error={serverErrors.email?.[0]}
            required
          >
            <Input
              name="email"
              type="email"
              defaultValue={strVal("email")}
            />
          </FormField>
        </div>

        <FormField
          label="Contact's Phone Number"
          error={serverErrors.phone?.[0]}
          required
        >
          <Input name="phone" type="tel" defaultValue={strVal("phone")} />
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
                  defaultChecked={initialClassifications.includes(c)}
                  className="size-4 accent-brand-red"
                />
                {c}
              </label>
            ))}
            <div className="flex items-center gap-2.5">
              <Label className="text-sm text-brand-ink">Other:</Label>
              <Input
                name="classification_other"
                defaultValue={initialOther}
                placeholder="Describe (optional)"
                className="h-8 flex-1"
              />
            </div>
          </div>
        </FormField>

        <FormField
          label="Performance Title"
          error={serverErrors.performance_title?.[0]}
          required
        >
          <Input
            name="performance_title"
            defaultValue={strVal("performance_title")}
          />
        </FormField>

        <FormField
          label="Detailed Description of the Performance"
          hint="The MC will reference this to introduce your performance."
          error={serverErrors.performance_description?.[0]}
          required
        >
          <Textarea
            name="performance_description"
            defaultValue={strVal("performance_description")}
            rows={4}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Performance Duration"
            hint="Format mm:ss — no longer than 5:30."
            error={serverErrors.duration?.[0]}
            required
          >
            <Input
              name="duration"
              defaultValue={strVal("duration")}
              placeholder="e.g. 4:30"
            />
          </FormField>

          <FormField
            label="Number of Performers"
            error={serverErrors.performer_count?.[0]}
            required
          >
            <Input
              name="performer_count"
              type="number"
              min={1}
              max={200}
              defaultValue={strVal("performer_count")}
            />
          </FormField>
        </div>

        <FormField
          label="Has this piece been performed before?"
          hint="If yes, please provide the date and the event name."
          error={serverErrors.performed_before?.[0]}
          required
        >
          <Textarea
            name="performed_before"
            defaultValue={strVal("performed_before")}
            rows={2}
          />
        </FormField>

        <FormField
          label="Age Range of Performers"
          hint="Include how many performers are under 18 years old."
          error={serverErrors.age_range?.[0]}
          required
        >
          <Input name="age_range" defaultValue={strVal("age_range")} />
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
          error={serverErrors.equipment_needs?.[0]}
          required
        >
          <Textarea
            name="equipment_needs"
            defaultValue={strVal("equipment_needs")}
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
            error={serverErrors.preferred_time_second?.[0]}
            required
          >
            <select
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
                defaultChecked={initialVideoOption === "provide"}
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
                defaultChecked={initialVideoOption === "later"}
                className="mt-0.5 size-4 shrink-0 accent-brand-red"
              />
              <span>
                I haven&apos;t recorded the video, will submit it later.
              </span>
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
                defaultChecked={initialDisclosures.includes(String(i))}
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
              submitting.
            </p>
            <Button
              type="button"
              variant="outline"
              className="border-brand-red text-brand-red hover:bg-brand-red/5"
              onClick={() => setWaiverOpen(true)}
            >
              Read &amp; Sign Waiver
            </Button>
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

      <Button
        type="submit"
        disabled={isPending || !waiverAgreed}
        className="w-full bg-brand-red text-white hover:bg-brand-red/90 disabled:opacity-50"
      >
        {isPending ? "Updating…" : "Update Application"}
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
