"use client";

import { useActionState } from "react";
import { signIn, type AuthFormState } from "@/lib/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(
    signIn,
    { success: false, message: "" }
  );

  return (
    <div className="glass mx-auto max-w-md space-y-6 rounded-2xl p-8">
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      <form action={action} className="space-y-4">
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input
            name="email"
            type="email"
            placeholder="admin@example.com"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label>Password</Label>
          <Input
            name="password"
            type="password"
            placeholder="Your password"
            required
          />
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="w-full bg-brand-red text-white hover:bg-brand-red/90"
        >
          {pending ? "Signing in…" : "Sign In"}
        </Button>
      </form>
    </div>
  );
}
