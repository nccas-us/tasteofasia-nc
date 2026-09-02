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
  description: "View your submitted applications.",
};

export default async function MyApplicationViewPage() {
  const session = await getVendorSession();
  if (!session) redirect("/my-application");

  const supabase = createServiceClient();
  const [vendorRes, performanceRes] = await Promise.all([
    supabase
      .from("vendor_applications")
      .select("*")
      .eq("email", session.email)
      .order("created_at", { ascending: false }),
    supabase
      .from("performance_applications")
      .select("*")
      .eq("email", session.email)
      .order("created_at", { ascending: false }),
  ]);

  const vendorApps = vendorRes.data ?? [];
  const performanceApps = performanceRes.data ?? [];
  const hasNone = vendorApps.length === 0 && performanceApps.length === 0;

  // Which booth(s) each vendor application currently holds, for display and to
  // seed the picker link.
  const boothsByApp: Record<string, string[]> = {};
  const vendorIds = vendorApps.map((a) => a.id);
  if (vendorIds.length > 0) {
    const { data: boothRows } = await supabase
      .from("booths")
      .select("code, application_id")
      .in("application_id", vendorIds);
    for (const row of boothRows ?? []) {
      (boothsByApp[row.application_id] ??= []).push(row.code);
    }
  }

  return (
    <Section>
      <SectionHeading>My Applications</SectionHeading>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
        Logged in as <strong>{session.email}</strong>
      </p>
      <div className="mx-auto mt-2 text-center">
        <VendorSignOut />
      </div>

      <div className="mx-auto mt-8 max-w-3xl space-y-8">
        {hasNone && (
          <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
            No applications found.
          </div>
        )}

        {vendorApps.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-brand-ink">
              Vendor Applications
            </h2>
            {vendorApps.map((app) => (
              <div key={app.id} className="glass card-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-brand-ink">
                      {app.business_name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Submitted on {formatDate(app.created_at)}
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
                  <Detail label="Items Selling" value={app.items_selling} full />
                  <Detail label="Service Window" value={app.service_window} />
                  <Detail
                    label="Truck Dimensions"
                    value={app.truck_dimensions}
                  />
                  <Detail label="Tables" value={app.tables} />
                  <Detail
                    label="Electrical Outlets"
                    value={app.electrical_outlets}
                  />
                  <Detail label="Chairs" value={app.chairs} />
                  <Detail label="Tents" value={app.tents} />
                  <Detail
                    label="Booth Location"
                    value={boothsByApp[app.id]?.join(" + ")}
                  />
                </dl>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href={`/my-application/edit/${app.id}`}
                    className="inline-flex items-center rounded-md bg-brand-red px-4 py-2 text-sm font-medium text-white hover:bg-brand-red/90"
                  >
                    Edit Application
                  </Link>
                  <Link
                    href={`/my-application/booth/${app.id}`}
                    className="inline-flex items-center rounded-md border border-brand-red px-4 py-2 text-sm font-medium text-brand-red hover:bg-brand-red/5"
                  >
                    {boothsByApp[app.id]?.length
                      ? "Change Booth"
                      : "Select Booth"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {performanceApps.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-brand-ink">
              Performance Applications
            </h2>
            {performanceApps.map((app) => (
              <div key={app.id} className="glass card-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-brand-ink">
                      {app.group_name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Submitted on {formatDate(app.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <Detail label="Performance Title" value={app.performance_title} />
                  <Detail label="Classification" value={app.performance_type} />
                  <Detail label="Contact Name" value={app.contact_name} />
                  <Detail label="Phone" value={app.phone} />
                  <Detail label="Duration" value={app.duration} />
                  <Detail
                    label="Number of Performers"
                    value={app.performer_count}
                  />
                  <Detail label="Age Range" value={app.age_range} />
                  <Detail
                    label="Preferred Time (1st)"
                    value={app.preferred_time_first}
                  />
                  <Detail
                    label="Preferred Time (2nd)"
                    value={app.preferred_time_second}
                  />
                  <Detail
                    label="Description"
                    value={app.performance_description}
                    full
                  />
                </dl>

                <div className="mt-4">
                  <Link
                    href={`/my-application/edit/performance/${app.id}`}
                    className="inline-flex items-center rounded-md bg-brand-red px-4 py-2 text-sm font-medium text-white hover:bg-brand-red/90"
                  >
                    Edit Application
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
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
