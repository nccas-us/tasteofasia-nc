"use client";

import { useActionState } from "react";
import {
  sendVerificationCode,
  verifyCode,
  type VerifyFormState,
} from "@/lib/actions/verification";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const initialState: VerifyFormState = {
  success: false,
  message: "",
  step: "email",
};

export function VerifyEmailForm() {
  const [sendState, sendAction, sendPending] = useActionState<
    VerifyFormState,
    FormData
  >(sendVerificationCode, initialState);

  const [verifyState, verifyAction, verifyPending] = useActionState<
    VerifyFormState,
    FormData
  >(verifyCode, initialState);

  const showCodeStep = sendState.step === "code" && sendState.success;
  const email = sendState.email;

  if (showCodeStep) {
    return (
      <form action={verifyAction} className="space-y-4">
        <input type="hidden" name="email" value={email} />

        {verifyState.message && !verifyState.success && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {verifyState.message}
          </div>
        )}

        <div className="rounded-lg border border-brand-green/30 bg-brand-green/5 p-4 text-sm text-brand-green">
          Verification code sent to <strong>{email}</strong>
        </div>

        <div className="space-y-1.5">
          <Label>
            <span className="text-destructive">*</span> Verification Code
          </Label>
          <Input
            name="code"
            placeholder="Enter 6-digit code"
            maxLength={6}
            autoFocus
            required
            className="text-center text-lg tracking-widest"
          />
        </div>

        <Button
          type="submit"
          disabled={verifyPending}
          className="w-full bg-brand-red text-white hover:bg-brand-red/90"
        >
          {verifyPending ? "Verifying…" : "Verify Code"}
        </Button>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="w-full text-center text-sm text-muted-foreground underline"
        >
          Use a different email
        </button>
      </form>
    );
  }

  return (
    <form action={sendAction} className="space-y-4">
      {sendState.message && !sendState.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {sendState.message}
        </div>
      )}

      <div className="space-y-1.5">
        <Label>
          <span className="text-destructive">*</span> Email Address
        </Label>
        <Input
          name="email"
          type="email"
          placeholder="Enter the email you used to apply"
          autoFocus
          required
        />
        <p className="text-xs text-muted-foreground">
          Enter the email address you used when submitting your vendor
          application. We&apos;ll send a verification code to confirm your
          identity.
        </p>
      </div>

      <Button
        type="submit"
        disabled={sendPending}
        className="w-full bg-brand-red text-white hover:bg-brand-red/90"
      >
        {sendPending ? "Sending…" : "Send Verification Code"}
      </Button>
    </form>
  );
}
