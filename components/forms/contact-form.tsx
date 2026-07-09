"use client";

import { useActionState, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactMessageSchema,
  CONTACT_TOPICS,
  type ContactMessageInput,
} from "@/lib/validators/contact";
import {
  submitContactMessage,
  type ContactFormState,
} from "@/lib/actions/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState<
    ContactFormState,
    FormData
  >(submitContactMessage, { success: false, message: "" });

  // Freeze at mount: uncontrolled inputs keep their DOM values across failed
  // submits, and Base UI warns if defaultValue changes after initialization.
  const [v] = useState(() => state.values ?? {});

  const {
    register,
    formState: { errors },
  } = useForm<ContactMessageInput>({
    resolver: zodResolver(contactMessageSchema),
    mode: "onBlur",
  });

  if (state.success) {
    return (
      <div className="mx-auto max-w-2xl glass rounded-2xl border-brand-green/30 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
        <h3 className="mt-4 text-xl font-semibold text-brand-green">
          Message Sent!
        </h3>
        <p className="mt-2 text-muted-foreground">{state.message}</p>
      </div>
    );
  }

  const serverErrors = state.errors ?? {};

  return (
    <form action={formAction} className="glass mx-auto max-w-2xl space-y-4 rounded-2xl p-8">
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      {/* Honeypot — hidden from real users */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Name"
          error={errors.name?.message || serverErrors.name?.[0]}
          required
        >
          <Input
            {...register("name")}
            name="name"
            defaultValue={v.name}
            placeholder="Your name"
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

      <div className="grid gap-4 sm:grid-cols-2">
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

        <FormField
          label="Topic"
          error={errors.topic?.message || serverErrors.topic?.[0]}
        >
          <select
            {...register("topic")}
            name="topic"
            defaultValue={v.topic || ""}
            className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Select topic (optional)</option>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        label="Message"
        error={errors.message?.message || serverErrors.message?.[0]}
        required
      >
        <Textarea
          {...register("message")}
          name="message"
          defaultValue={v.message}
          placeholder="How can we help?"
          rows={5}
        />
      </FormField>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-brand-red text-white hover:bg-brand-red/90"
      >
        {isPending ? "Sending…" : "Send Message"}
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
