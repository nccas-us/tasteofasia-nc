import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${SITE.name}.`,
};

const FAQS = [
  {
    q: "When is the event?",
    a: `${SITE.eventDate}, ${SITE.eventTime}`,
  },
  {
    q: "Where is the event?",
    a: SITE.location + ". The final venue address will be announced soon.",
  },
  {
    q: "Is admission free?",
    a: "Admission details will be announced closer to the event.",
  },
  {
    q: "How can I apply as a vendor?",
    a: "Visit the Vendor Registration page and submit your application. Our team will review it and follow up by email.",
  },
  {
    q: "How can my group perform?",
    a: "Visit the Performance Registration page and register your performance. We welcome dance, music, martial arts, and other cultural performances.",
  },
  {
    q: "Is the event family-friendly?",
    a: "Yes! Taste of Asia NC is a family-friendly event with activities for all ages.",
  },
  {
    q: "Where can I park?",
    a: "Public parking decks and lots surround Moore Square, including the Moore Square Parking Deck and Moore Square Lot. See the Parking Map under Plan Your Visit for all locations.",
  },
  {
    q: "Who should I contact for sponsorship?",
    a: "Visit the Contact page or reach out to our team directly. We'd love to discuss sponsorship opportunities.",
  },
];

export default function FAQPage() {
  return (
    <Section>
      <SectionHeading>Frequently Asked Questions</SectionHeading>
      <dl className="glass mx-auto mt-10 max-w-3xl divide-y divide-white/20 rounded-2xl p-8">
        {FAQS.map((faq) => (
          <div key={faq.q} className="py-6">
            <dt className="text-lg font-semibold text-brand-ink">{faq.q}</dt>
            <dd className="mt-2 text-brand-ink/70">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
