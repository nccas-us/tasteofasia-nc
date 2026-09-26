import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/site/section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description: `Everything you need to know about attending ${SITE.name}.`,
};

export default function PlanYourVisitPage() {
  return (
    <Section>
      <SectionHeading>Plan Your Visit</SectionHeading>
      <div className="glass mx-auto mt-10 max-w-3xl space-y-6 rounded-2xl p-8 text-brand-ink/80">
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">Date &amp; Time</h3>
          <p>{SITE.eventDate}, {SITE.eventTime}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">Location</h3>
          <p>{SITE.location}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">Parking</h3>
          <p>
            Public parking decks and lots surround Moore Square. See the{" "}
            <Link href="/parking-map" className="font-medium text-brand-red underline">
              Parking Map
            </Link>{" "}
            for locations.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">Family Friendly</h3>
          <p>
            Taste of Asia NC is a family-friendly event with activities for all
            ages. Children are welcome!
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">What to Bring</h3>
          <p>
            Bring your appetite, sunscreen, and a reusable water bottle. Cash and
            card are both accepted by most vendors.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">Accessibility</h3>
          <p>
            The venue is wheelchair accessible. If you have specific
            accessibility needs, please contact us in advance.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-ink">Weather &amp; Rain Plan</h3>
          <p>
            The event will take place rain or shine. Check back closer to the
            event for weather-related updates.
          </p>
        </div>
      </div>
    </Section>
  );
}
