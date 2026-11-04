import { RaleighAcknowledgments } from "@/components/site/raleigh-acknowledgments";
import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Moore Square, Raleigh NC Venue",
  description: "Parking, vendor information, booth map, and stage program for the October 3, 2026 Taste of Asia festival at Moore Square, Raleigh.",
};
const resources = [
  { title: "Parking & Arrival", description: "Explore the parking decks, lots, and bus connections around Moore Square.", href: "/parking-map", label: "View Parking Map", pdf: "/parking-map.pdf" },
  { title: "Vendor Information", description: "Find information for food vendors, market stalls, and community exhibitors at the Raleigh venue.", href: "/vendors", label: "View Vendor Information" },
  { title: "Booth Map & Vendor Directory", description: "Browse the 2026 booth layout, vendor directory, and festival service locations.", href: "/booth-map", label: "View Booth Map", pdf: "/booth-map-with-directory.pdf" },
  { title: "Stage Program", description: "Look back at the performances and cultural celebrations on the 2026 main stage.", href: "/program", label: "View Stage Program", pdf: "/performance-programs.pdf" },
];
export default function RaleighVenuePage() {
  return <Section>
    <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-brand-red">2026 Festival · October 3, 2026</p>
    <SectionHeading>Moore Square, Raleigh NC Venue</SectionHeading>
    <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-muted-foreground">Your guide to our 2026 Raleigh festival: parking, vendors, booth locations, and the stage program.</p>
    <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-orange-200 bg-brand-cream p-5 text-center">These resources are from the 2026 event. <Link className="font-semibold text-brand-red underline" href="/venues/cary">Cary NC venue details are coming soon.</Link></div>
    <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
      {resources.map(resource => <article key={resource.href} className="flex flex-col rounded-2xl border border-orange-200 bg-white p-7 shadow-sm">
        <h2 className="text-xl font-bold">{resource.title}</h2>
        <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{resource.description}</p>
        <Link href={resource.href} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-red px-4 py-3 text-center font-semibold text-white hover:bg-brand-red/90">{resource.label}</Link>
        {resource.pdf && <a href={resource.pdf} target="_blank" rel="noopener noreferrer" className="mt-3 py-2 text-center text-sm font-semibold text-brand-red underline">Download PDF<span className="sr-only">: {resource.title} (opens in a new tab)</span></a>}
      </article>)}
    </div>
    <RaleighAcknowledgments />
  </Section>;
}
