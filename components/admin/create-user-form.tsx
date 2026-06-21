"use client";

import { useActionState } from "react";
import { createAdminUser, type AuthFormState } from "@/lib/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function CreateUserForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(
    createAdminUser,
    { success: false, message: "" }
  );

  return (
    <form action={action} className="space-y-4">
      {state.message && !state.success && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {state.message}
        </div>
      )}

      {state.message && state.success && (
        <div className="rounded-lg border border-brand-green/30 bg-brand-green/5 p-4 text-sm text-brand-green">
          {state.message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>
            First Name <span className="text-destructive">*</span>
          </Label>
          <Input name="first_name" placeholder="First name" required />
        </div>
        <div className="space-y-1.5">
          <Label>Last Name</Label>
          <Input name="last_name" placeholder="Last name" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>
          Email <span className="text-destructive">*</span>
        </Label>
        <Input
          name="email"
          type="email"
          placeholder="newadmin@example.com"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label>
          Password <span className="text-destructive">*</span>
        </Label>
        <Input
          name="password"
          type="password"
          placeholder="Min 6 characters"
          minLength={6}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label>Role</Label>
        <select
          name="role"
          defaultValue="admin"
          className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="admin">Admin</option>
          <option value="reviewer">Reviewer</option>
          <option value="owner">Owner</option>
        </select>
      </div>

      <Button
        type="submit"
        disabled={pending}
        className="bg-brand-red text-white hover:bg-brand-red/90"
      >
        {pending ? "Creating…" : "Create User"}
      </Button>
    </form>
  );
}
