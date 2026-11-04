import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/site/section";
export const metadata: Metadata = { title: "Cary NC Venue — Coming Soon", description: "Taste of Asia is coming to Downtown Cary Park in May 2027. Exact date and time TBD; parking and vendor details coming soon." };
export default function CaryVenuePage() {
  return <Section>
    <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-brand-red">The next chapter · May 2027</p>
    <SectionHeading>Cary NC Venue</SectionHeading>
    <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-orange-200 bg-brand-cream p-8 text-center sm:p-12">
      <span className="inline-block rounded-full bg-brand-gold px-5 py-2 text-sm font-bold uppercase tracking-wider">Coming Soon</span>
      <h2 className="mt-6 text-3xl font-bold">Downtown Cary Park</h2>
      <p className="mt-3 text-xl">Cary, North Carolina · May 2027</p>
      <p className="mt-3 font-semibold text-brand-red">Exact date &amp; time TBD</p>
      <p className="mx-auto mt-6 max-w-lg leading-relaxed text-muted-foreground">We look forward to bringing Culture, Cuisine, and Community to Cary. Parking, vendor information, booth layout, and the stage program will be announced here.</p>
      <Link href="/contact" className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-brand-red px-6 py-3 font-semibold text-white hover:bg-brand-red/90">Contact the Festival Team</Link>
      <p className="mt-6 text-sm"><Link href="/venues/raleigh" className="text-brand-red underline">Explore our 2026 Moore Square, Raleigh venue</Link></p>
    </div>
  </Section>;
}
