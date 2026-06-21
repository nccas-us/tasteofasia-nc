import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getVendorSession } from "@/lib/auth/vendor-session";
import { createServiceClient } from "@/lib/supabase/service";
import { Section, SectionHeading } from "@/components/site/section";
import { StatusBadge } from "@/components/admin/status-badge";
import { VendorSignOut } from "@/components/forms/vendor-sign-out";

export const metadata: Metadata = {
  title: "My Applications",
  description: "View your submitted vendor applications.",
};

export default async function MyApplicationViewPage() {
  const session = await getVendorSession();
  if (!session) redirect("/my-application");

  const supabase = createServiceClient();
  const { data: applications } = await supabase
    .from("vendor_applications")
    .select("*")
    .eq("email", session.email)
    .order("created_at", { ascending: false });

  return (
    <Section>
      <SectionHeading>My Applications</SectionHeading>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
        Logged in as <strong>{session.email}</strong>
      </p>
      <div className="mx-auto mt-2 text-center">
        <VendorSignOut />
      </div>

      <div className="mx-auto mt-8 max-w-3xl space-y-6">
        {(!applications || applications.length === 0) && (
          <div className="rounded-lg border bg-white p-8 text-center text-muted-foreground">
            No applications found.
          </div>
        )}

        {applications?.map((app) => (
          <div key={app.id} className="rounded-lg border bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-brand-ink">
                  {app.business_name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Submitted on{" "}
                  {new Date(app.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <StatusBadge status={app.status} />
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <Detail label="Name" value={app.first_last_name} />
              <Detail label="Asian Country" value={app.asian_country} />
              <Detail label="Main Contact" value={app.main_contact} />
              <Detail label="Phone" value={app.phone} />
              <Detail label="Non-profit" value={app.is_nonprofit} />
              <Detail label="Booth Type" value={app.booth_type} />
              <Detail
                label="Items Selling"
                value={app.items_selling}
                full
              />
              <Detail label="Service Window" value={app.service_window} />
              <Detail label="Truck Dimensions" value={app.truck_dimensions} />
              <Detail label="Tables" value={app.tables} />
              <Detail label="Electrical Outlets" value={app.electrical_outlets} />
              <Detail label="Chairs" value={app.chairs} />
              <Detail label="Tents" value={app.tents} />
            </dl>

            <div className="mt-4">
              <Link
                href={`/my-application/edit/${app.id}`}
                className="inline-flex items-center rounded-md bg-brand-red px-4 py-2 text-sm font-medium text-white hover:bg-brand-red/90"
              >
                Edit Application
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Detail({
  label,
  value,
  full,
}: {
  label: string;
  value: string | number | null | undefined;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 whitespace-pre-line">{value ?? "—"}</dd>
    </div>
  );
}
