import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { StatusBadge } from "@/components/admin/status-badge";

export default async function AdminMessagesPage() {
  const supabase = createServiceClient();
  const { data: messages } = await supabase
    .from("contact_messages")
    .select("id, name, email, topic, status, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-ink">Contact Messages</h1>

      {/* Mobile card layout */}
      <div className="mt-6 space-y-4 md:hidden">
        {messages?.map((m) => (
          <Link
            key={m.id}
            href={`/admin/messages/${m.id}`}
            className="glass card-hover block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-brand-ink">{m.name}</h2>
              <StatusBadge status={m.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{m.email}</p>
            <div className="mt-2 text-xs text-muted-foreground">
              <span>{m.topic || "No topic"}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Submitted {new Date(m.created_at).toLocaleDateString()}
            </p>
          </Link>
        ))}
        {(!messages || messages.length === 0) && (
          <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
            No messages yet.
          </div>
        )}
      </div>

      {/* Desktop table layout */}
      <div className="mt-6 hidden overflow-x-auto rounded-2xl glass md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Topic</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Submitted Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {messages?.map((m) => (
              <tr key={m.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{m.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{m.email}</td>
                <td className="px-4 py-3">{m.topic || "—"}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={m.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(m.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/messages/${m.id}`}
                    className="text-brand-red hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {(!messages || messages.length === 0) && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No messages yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
