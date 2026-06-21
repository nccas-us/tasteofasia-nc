"use client";

import { useTransition, useState } from "react";
import { updateAdminNotes } from "@/lib/actions/admin";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function AdminNotes({
  table,
  id,
  initialNotes,
}: {
  table: string;
  id: string;
  initialNotes: string | null;
}) {
  const [notes, setNotes] = useState(initialNotes ?? "");
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await updateAdminNotes(table, id, notes);
      setSaved(true);
    });
  }

  return (
    <div className="space-y-2">
      <Textarea
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value);
          setSaved(false);
        }}
        placeholder="Internal notes (not visible to applicant)"
        rows={3}
      />
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          onClick={handleSave}
          disabled={isPending}
          className="bg-brand-ink text-white hover:bg-brand-ink/90"
        >
          {isPending ? "Saving…" : "Save Notes"}
        </Button>
        {saved && (
          <span className="text-xs text-brand-green">Saved</span>
        )}
      </div>
    </div>
  );
}
