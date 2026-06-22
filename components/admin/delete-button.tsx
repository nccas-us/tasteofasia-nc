"use client";

import { useState } from "react";
import { deleteRecord } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function DeleteButton({
  table,
  id,
  label = "Delete",
}: {
  table: string;
  id: string;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    await deleteRecord(table, id);
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-destructive">Are you sure?</span>
        <Button
          size="sm"
          variant="destructive"
          disabled={deleting}
          onClick={handleDelete}
        >
          {deleting ? "Deleting…" : "Yes, delete"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setConfirming(false)}
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <Button
      size="sm"
      variant="outline"
      className="text-destructive border-destructive/30 hover:bg-destructive/5"
      onClick={() => setConfirming(true)}
    >
      <Trash2 className="mr-1.5 h-4 w-4" />
      {label}
    </Button>
  );
}
