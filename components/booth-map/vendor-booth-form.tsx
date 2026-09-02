"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { BoothPicker } from "@/components/booth-map/booth-picker";
import type { PublicBooth } from "@/lib/booth-map/present";
import { setMyBooths, type BoothSelectState } from "@/lib/actions/booth";
import { Button } from "@/components/ui/button";

export function VendorBoothForm({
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
  >(setMyBooths, { success: false, message: "" });

  return (
    <form
      action={formAction}
      className="glass mx-auto max-w-3xl space-y-4 rounded-2xl p-6"
    >
      <input type="hidden" name="application_id" value={applicationId} />

      {state.message && (
        <div
          className={
            state.success
              ? "flex items-center gap-2 rounded-lg border border-brand-green/30 bg-brand-green/5 p-4 text-sm text-brand-green"
              : "rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          }
        >
          {state.success && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          {state.message}
        </div>
      )}

      <BoothPicker
        boothType={boothType}
        booths={booths}
        defaultSelected={currentCodes}
        ownedCodes={currentCodes}
        error={state.error}
      />

      <Button
        type="submit"
        disabled={isPending}
        className="bg-brand-red text-white hover:bg-brand-red/90"
      >
        {isPending ? "Saving…" : "Save Booth Selection"}
      </Button>
    </form>
  );
}
