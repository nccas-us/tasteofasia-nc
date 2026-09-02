"use client";

import { useActionState } from "react";
import { BoothPicker } from "@/components/booth-map/booth-picker";
import type { PublicBooth } from "@/lib/booth-map/present";
import { adminSetBooths, type BoothSelectState } from "@/lib/actions/booth";
import { Button } from "@/components/ui/button";

export function AdminBoothAssign({
  applicationId,
  boothType,
  booths,
  currentCodes,
}: {
  applicationId: string;
  boothType: string;
  booths: PublicBooth[];
  currentCodes: string[];
}) {
  const [state, formAction, isPending] = useActionState<
    BoothSelectState,
    FormData
  >(adminSetBooths, { success: false, message: "" });

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="application_id" value={applicationId} />

      <p className="text-sm text-muted-foreground">
        Current assignment:{" "}
        <span className="font-medium text-brand-ink">
          {currentCodes.length ? currentCodes.join(" + ") : "none"}
        </span>
      </p>

      {state.message && (
        <div
          className={
            state.success
              ? "rounded-lg border border-brand-green/30 bg-brand-green/5 p-4 text-sm text-brand-green"
              : "rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          }
        >
          {state.message}
        </div>
      )}

      <BoothPicker
        boothType={boothType}
        booths={booths}
        defaultSelected={currentCodes}
        enforceRules={false}
      />

      <Button
        type="submit"
        disabled={isPending}
        className="bg-brand-ink text-white hover:bg-brand-ink/90"
      >
        {isPending ? "Saving…" : "Save Booth Assignment"}
      </Button>
    </form>
  );
}
