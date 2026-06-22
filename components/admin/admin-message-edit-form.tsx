"use client";

import { useActionState } from "react";
import {
  adminUpdateMessage,
  type AdminEditState,
} from "@/lib/actions/admin";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AdminMessageEditForm({ msg }: { msg: any }) {
  const [state, formAction, isPending] = useActionState<
    AdminEditState,
    FormData
  >(adminUpdateMessage, { success: false, message: "" });

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={msg.id} />

      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      <Field label="Name">
        <Input name="name" defaultValue={msg.name} />
      </Field>
      <Field label="Email">
        <Input name="email" type="email" defaultValue={msg.email} />
      </Field>
      <Field label="Phone">
        <Input name="phone" type="tel" defaultValue={msg.phone ?? ""} />
      </Field>
      <Field label="Topic">
        <Input name="topic" defaultValue={msg.topic ?? ""} />
      </Field>
      <Field label="Message">
        <Textarea name="message" defaultValue={msg.message} rows={6} />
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
