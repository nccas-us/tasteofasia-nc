import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { StatusSelect } from "@/components/admin/status-select";
import { AdminNotes } from "@/components/admin/admin-notes";
import { DeleteButton } from "@/components/admin/delete-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminMessageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: msg } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("id", id)
    .single();

  if (!msg) notFound();

  return (
    <div>
      <Link
        href="/admin/messages"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Messages
      </Link>

      <div className="rounded-lg border bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-brand-ink">
            Message from {msg.name}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Status:</span>
            <StatusSelect
              table="contact_messages"
              id={msg.id}
              currentStatus={msg.status}
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/admin/messages/${msg.id}/edit`}
            className={cn(buttonVariants({ size: "sm" }), "bg-brand-red hover:bg-brand-red/90")}
          >
            Edit
          </Link>
          <DeleteButton table="contact_messages" id={msg.id} />
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Name
            </dt>
            <dd className="mt-1 text-sm text-brand-ink">{msg.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Email
            </dt>
            <dd className="mt-1 text-sm text-brand-ink">{msg.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Phone
            </dt>
            <dd className="mt-1 text-sm text-brand-ink">{msg.phone || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Topic
            </dt>
            <dd className="mt-1 text-sm text-brand-ink">{msg.topic || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Submitted
            </dt>
            <dd className="mt-1 text-sm text-brand-ink">
              {new Date(msg.created_at).toLocaleString()}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Message
          </h2>
          <p className="mt-2 whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-brand-ink">
            {msg.message}
          </p>
        </div>

        <div className="mt-8">
          <h2 className="mb-2 text-sm font-semibold text-brand-ink">
            Admin Notes
          </h2>
          <AdminNotes
            table="contact_messages"
            id={msg.id}
            initialNotes={msg.admin_notes}
          />
        </div>
      </div>
    </div>
  );
}
