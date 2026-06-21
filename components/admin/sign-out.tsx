"use client";

import { signOut } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";

export function AdminSignOut() {
  return (
    <form action={signOut}>
      <Button type="submit" variant="outline" size="sm">
        Sign Out
      </Button>
    </form>
  );
}
