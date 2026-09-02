"use client";

import { useActionState, useState, useCallback, useEffect } from "react";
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
import { calculateTotalBalance } from "@/lib/constants";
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
import { CheckCircle2, CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { BoothPicker } from "@/components/booth-map/booth-picker";
import type { PublicBooth } from "@/lib/booth-map/present";

const WAIVER_SECTIONS = [
  {
    title: "General Release",
    text: `The Undersigned does hereby release, forever discharge, and hold harmless TOA, the City of Raleigh, and their respective employees, volunteers, agents, representatives, and sponsors from any and all actions, claims, damages, demands, or liabilities, suits, damages, claims, and demands whatsoever in law or in equity from any loss or damage to property of the Undersigned while in possession or supervision of the festival, its agents, representatives, or employees. The Undersigned consents to enforcement of all festival rules.`,
  },
  {
    title: "Photo Release",
    text: `The Undersigned grants permission for photographs, video recordings, and images of their booth, products, displays, and participation in the Taste of Asia Festival to be used for promotional and marketing purposes. Festival management reserves the right to disqualify or expel any exhibitor failing to follow festival guidelines or causing any problems to fellow exhibitors, patrons, or management. Festival management reserves the right to make the final interpretation of all festival rules and policies.`,
  },
  {
    title: "No Refund Policy",
    text: `I acknowledge that all vendor fees are non-refundable once payment has been received and the vendor space has been reserved.`,
  },
  {
    title: "Insurance & Indemnification",
    text: `I have read and understand the Insurance Requirements and agree to comply with them.

Taste of Asia strongly encourages all vendors to carry Commercial General Liability insurance and to provide a Certificate of Insurance (COI). Vendors who do not provide a COI will not automatically be disqualified from participating.

However, Taste of Asia reserves the sole right to require a Certificate of Insurance (COI) from any vendor whose products, equipment, operations, cooking methods, use of open flames, propane, or other activities are determined to present an elevated level of risk. If requested, the COI must name Taste of Asia and the City of Raleigh as Additional Insureds and provide minimum Commercial General Liability coverage of $1,000,000 per occurrence and $2,000,000 aggregate. Vendors who are required to provide proof of insurance must do so before participating in the event.

Whether or not the aforementioned Certificate of Insurance is issued, each vendor will be liable and responsible for the products being exhibited and for the actions of the individuals representing the company and/or products. While at the host site of the event, Taste of Asia is not liable or responsible for any damages or additional costs or any damages occurred as part of vendor activities.

To the fullest extent permitted by law, vendors, exhibitors and performers shall indemnify, defend and hold harmless the City of Raleigh, each of the City's officers, officials, employees, agents, independent contractors, TOA, its staff, officers, and volunteers from and against any and all losses, damages, costs, expenses (including attorneys' fees), obligations, duties, fines, penalties, royalties, interest charges and other liabilities paid or incurred by any of them as a result of any claims, demands, lawsuits, actions, or proceedings: arising from other vendors, performers or attendees, employees or subcontractors relating to this Contract, including but not limited to any liability caused by an accident or other occurrence resulting in bodily injury, death, sickness or disease to any person(s) or damage or destruction to any property, real or personal, tangible or intangible; including but not limited to claims relating to worker's compensation, failure to withhold taxes and the like.`,
  },
];

const WAIVER_NOTES = [
  "Please check and respond to emails in a timely manner, as email will be our primary method of communication.",
  "Food vendors are responsible for obtaining all required permits, licenses, inspections, and approvals from Raleigh and other applicable authorities.",
  "Please do not submit payment until you have received an official acceptance notice from TOA.",
];

const VOLUNTARY_PARTICIPATION = `I AM VOLUNTARILY PARTICIPATING IN THE TASTE OF ASIA FESTIVAL AND I AM PARTICIPATING IN THE ACTIVITY ENTIRELY AT MY OWN RISK. I agree to indemnify and hold harmless TOA, its organizers, volunteers, representatives, and the City of Raleigh against any and all claims, suits or actions of any kind whatsoever for liability, damages, compensation or otherwise brought by me or anyone on my behalf, including attorney's fees and any related costs, if litigation arises pursuant to any claims made by me or by anyone else acting on my behalf. If TOA incurs any such expenses as a result of claims arising from my participation, I agree to reimburse TOA for those expenses.`;

const CONFIRMATION_TEXT = `I ACKNOWLEDGE THAT I HAVE CAREFULLY READ THIS "WAIVER AND RELEASE" AND FULLY UNDERSTAND THAT IT IS A RELEASE OF LIABILITY. I EXPRESSLY AGREE TO RELEASE AND DISCHARGE TOA, THE CITY OF RALEIGH, AND ALL OF ITS AFFILIATES, MANAGERS, MEMBERS, AGENTS, ATTORNEYS, STAFF, VOLUNTEERS, HEIRS, REPRESENTATIVES, SUCCESSORS AND ASSIGNS, FROM ANY AND ALL CLAIMS OR CAUSES OF ACTION AND I AGREE TO VOLUNTARILY WAIVE ANY RIGHT THAT I MAY OTHERWISE HAVE TO BRING A LEGAL ACTION AGAINST TOA, THE CITY OF RALEIGH, OR THEIR REPRESENTATIVES FOR PERSONAL INJURY, PROPERTY DAMAGE, OR OTHER LOSSES ARISING FROM MY PARTICIPATION IN THE EVENT.`;

export function VendorForm({
  booths,
  defaultBoothType = "",
  defaultBoothCodes = [],
}: {
  booths: PublicBooth[];
  defaultBoothType?: string;
  defaultBoothCodes?: string[];
}) {
  const [state, formAction, isPending] = useActionState<
    VendorFormState,
    FormData
  >(submitVendorApplication, { success: false, message: "" });

  const [waiverOpen, setWaiverOpen] = useState(false);
  const [waiverAgreed, setWaiverAgreed] = useState(false);
  const [waiverSignatureDate, setWaiverSignatureDate] = useState<Date | undefined>(undefined);
  const [waiverAgreementName, setWaiverAgreementName] = useState("");
  const [waiverError, setWaiverError] = useState("");

  // Freeze at mount: uncontrolled inputs keep their DOM values across failed
  // submits, and Base UI warns if defaultValue changes after initialization.
  const [v] = useState(() => state.values ?? {});

  const [selectedBooth, setSelectedBooth] = useState(
    v.booth_type || defaultBoothType || ""
  );
  const [numTables, setNumTables] = useState(Number(v.tables) || 0);
  const [numChairs, setNumChairs] = useState(Number(v.chairs) || 0);
  const [numOutlets, setNumOutlets] = useState(Number(v.electrical_outlets) || 0);
  const [numTents, setNumTents] = useState(Number(v.tents) || 0);
  const [totalBalance, setTotalBalance] = useState(v.total_balance || "");

  const recalc = useCallback(() => {
    setTotalBalance(calculateTotalBalance(selectedBooth, numTables, numChairs, numOutlets, numTents));
  }, [selectedBooth, numTables, numChairs, numOutlets, numTents]);

  useEffect(() => { recalc(); }, [recalc]);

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

  function handleWaiverAgree() {
    if (!waiverSignatureDate) {
      setWaiverError("Please select a date.");
      return;
    }
    if (!waiverAgreementName.trim()) {
      setWaiverError("Please type your name in agreement.");
      return;
    }
    setWaiverError("");
    setWaiverAgreed(true);
    setWaiverOpen(false);
  }

  return (
    <form action={formAction} className="glass mx-auto max-w-2xl space-y-6 rounded-2xl p-8">
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      {/* Hidden fields for waiver data */}
      <input type="hidden" name="signature" value={waiverSignatureDate ? format(waiverSignatureDate, "MM/dd/yyyy") : ""} />
      <input type="hidden" name="agreement_name" value={waiverAgreementName} />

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
          error={
            errors.first_last_name?.message ||
            serverErrors.first_last_name?.[0]
          }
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
          error={
            errors.asian_country?.message || serverErrors.asian_country?.[0]
          }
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
          error={
            errors.main_contact?.message || serverErrors.main_contact?.[0]
          }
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
          error={
            errors.business_name?.message || serverErrors.business_name?.[0]
          }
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
          error={
            errors.is_nonprofit?.message || serverErrors.is_nonprofit?.[0]
          }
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
          error={
            errors.items_selling?.message || serverErrors.items_selling?.[0]
          }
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
                  checked={selectedBooth === type}
                  onChange={() => setSelectedBooth(type)}
                  className="mt-0.5 h-4 w-4 accent-brand-red"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </FormField>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-brand-red">
            Choose Your Booth
          </h3>
          <BoothPicker
            boothType={selectedBooth}
            booths={booths}
            defaultSelected={defaultBoothCodes}
            error={serverErrors.booth_codes?.[0]}
          />
        </div>

        <FormField
          label="If you are a truck or trailer, what side is your service window on?"
          error={
            errors.service_window?.message || serverErrors.service_window?.[0]
          }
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
          error={
            errors.truck_dimensions?.message ||
            serverErrors.truck_dimensions?.[0]
          }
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
              value={numTables}
              onChange={(e) => setNumTables(Number(e.target.value))}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="110V AC Electrical Outlet — $80 each"
            error={
              errors.electrical_outlets?.message ||
              serverErrors.electrical_outlets?.[0]
            }
          >
            <select
              {...register("electrical_outlets")}
              name="electrical_outlets"
              value={numOutlets}
              onChange={(e) => setNumOutlets(Number(e.target.value))}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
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
              value={numChairs}
              onChange={(e) => setNumChairs(Number(e.target.value))}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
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
              value={numTents}
              onChange={(e) => setNumTents(Number(e.target.value))}
              className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[0, 1, 2].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* Payment Info */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Payment Information
        </legend>
        <input type="hidden" name="total_balance" value={totalBalance} />
        <FormField label="Total Balance">
          <input
            value={totalBalance || "—"}
            readOnly
            className="flex h-8 w-full rounded-lg border border-input bg-muted px-2.5 py-1 text-sm font-semibold outline-none"
          />
        </FormField>
      </fieldset>

      {/* Waiver & Signature */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-brand-ink">
          Waiver & Release Agreement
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
              Signature Date: {waiverSignatureDate ? format(waiverSignatureDate, "MM/dd/yyyy") : ""}
            </p>
            <p className="text-xs text-muted-foreground">
              Name: {waiverAgreementName}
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
              You must read and agree to the Waiver & Release Agreement before
              submitting your application.
            </p>
            <Button
              type="button"
              variant="outline"
              className="border-brand-red text-brand-red hover:bg-brand-red/5"
              onClick={() => setWaiverOpen(true)}
            >
              Read & Sign Waiver Agreement
            </Button>
            {(serverErrors.signature || serverErrors.agreement_name) && (
              <p className="mt-2 text-xs text-destructive">
                Please sign the waiver agreement before submitting.
              </p>
            )}
          </div>
        )}

        <Dialog open={waiverOpen} onOpenChange={setWaiverOpen}>
          <DialogContent className="max-h-[90vh] sm:max-w-2xl overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-xl text-brand-red">
                Applicant Electronic Signature and Date
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 text-sm">
              {WAIVER_SECTIONS.map((section) => (
                <div key={section.title}>
                  <h3 className="font-bold text-brand-ink">
                    {section.title}:
                  </h3>
                  <p className="mt-1 whitespace-pre-line text-muted-foreground">
                    {section.text}
                  </p>
                </div>
              ))}

              <div className="space-y-2 border-t pt-4">
                {WAIVER_NOTES.map((note, i) => (
                  <p key={i} className="text-muted-foreground">
                    {note}
                  </p>
                ))}
              </div>

              <div className="rounded-lg border border-brand-red/20 bg-brand-red/5 p-4">
                <p className="font-semibold text-brand-ink">
                  {VOLUNTARY_PARTICIPATION}
                </p>
              </div>

              <div className="glass rounded-xl p-4">
                <p className="font-bold uppercase text-brand-ink">
                  Confirmation:
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {CONFIRMATION_TEXT}
                </p>
              </div>

              {/* Signature fields */}
              <div className="space-y-4 border-t pt-4">
                <div className="space-y-1.5">
                  <Label>
                    <span className="text-destructive">*</span>{" "}
                    Please type your name in agreement
                  </Label>
                  <Input
                    value={waiverAgreementName}
                    onChange={(e) => setWaiverAgreementName(e.target.value)}
                    placeholder="Type your full name"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    <span className="text-destructive">*</span> Signature Date
                  </Label>
                  <Popover>
                    <PopoverTrigger
                      className={`flex h-9 w-full items-center justify-start rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs ${!waiverSignatureDate ? "text-muted-foreground" : ""}`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {waiverSignatureDate ? format(waiverSignatureDate, "MM/dd/yyyy") : "Select date"}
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
        {isPending ? "Submitting…" : "Submit Application"}
      </Button>
      {!waiverAgreed && (
        <p className="text-center text-xs text-muted-foreground">
          Please sign the Waiver & Release Agreement above before submitting.
        </p>
      )}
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
