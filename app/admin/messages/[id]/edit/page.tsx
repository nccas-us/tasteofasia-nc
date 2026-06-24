import { notFound } from "next/navigation";
import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { AdminMessageEditForm } from "@/components/admin/admin-message-edit-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminMessageEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createServiceClient();
  const { data: msg } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("id", id)
    .single();

  if (!msg) notFound();

  return (
    <div>
      <Link
        href={`/admin/messages/${id}`}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-4")}
      >
        &larr; Back to Message
      </Link>

      <h1 className="text-2xl font-bold text-brand-ink">
        Edit: Message from {msg.name}
      </h1>

      <div className="mt-6 glass rounded-2xl p-6">
        <AdminMessageEditForm msg={msg} />
      </div>
    </div>
  );
}
