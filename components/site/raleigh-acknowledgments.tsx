import Image from "next/image";
import { RaleighSponsors } from "@/components/site/raleigh-sponsors";
import Link from "next/link";

const COHOSTS = [
  {
    "name": "North Carolina Asian Americans Alliance",
    "href": "https://ncaaalliance.org",
    "logo": "ncaaa"
  },
  {
    "name": "North Carolina Chinese American Society",
    "href": "https://nccas.us",
    "logo": "nccas"
  },
  {
    "name": "AANHPI Unity Collective",
    "href": "https://www.aanhpiunitycollective.org",
    "logo": "unity"
  },
  {
    "name": "Carolina AAPI Business Alliance",
    "href": "https://www.cabausa.org",
    "logo": "caba"
  },
  {
    "name": "North Carolina Chinese Business Association",
    "href": "https://www.nc-cba.org",
    "logo": "nccba"
  },
  {
    "name": "Nepal Center of North Carolina",
    "href": "https://www.ncnepal.org",
    "logo": "nepal"
  },
  {
    "name": "Japan-America Society of North Carolina",
    "href": "https://www.jasnc.org",
    "logo": "jasnc"
  },
  {
    "name": "One Heart Many Hands NC",
    "href": "https://www.facebook.com/OneHeartManyHandsNC",
    "logo": "oneheart"
  },
  {
    "name": "Cambodian Association of North Carolina",
    "href": "https://www.cambodianassociation-nc.org",
    "logo": "cambodia"
  },
  { name: "North Carolina Asian Americans Together (NCAAT)", href: "https://ncaat.org", logo: "ncaat" }
] as const;

export function RaleighAcknowledgments() {
  return (
    <section id="raleigh-thanks" aria-labelledby="raleigh-cohosts-heading" className="scroll-mt-24 mt-12 overflow-hidden rounded-3xl border border-orange-200 bg-brand-cream">
      <div className="p-6 sm:p-10">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-brand-red">October 3, 2026 · Moore Square, Raleigh</p>
        <h2 id="raleigh-cohosts-heading" className="mt-3 text-center text-2xl font-bold sm:text-3xl">Thank You to Our 2026 Raleigh Event Co-hosts</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-muted-foreground">Together, you helped bring Culture, Cuisine, and Community to life. We are grateful to each of our co-hosts for making this celebration possible.</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COHOSTS.map((host) => (
            <li key={host.href} className="overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-sm transition-shadow hover:shadow-md">
              <a href={host.href} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col p-5 text-center hover:text-brand-red">
                <div className={(host.logo === "caba" || host.logo === "ncaat") ? "relative mb-4 h-28 rounded-xl bg-[#713528]" : "relative mb-4 h-28 rounded-xl bg-white"}>
                  <Image src={`/images/partners/${host.logo}.webp`} alt="" fill sizes="(max-width: 639px) 80vw, (max-width: 1023px) 40vw, 320px" className="object-contain p-3" />
                </div>
                <span className="flex-1 text-sm font-semibold leading-relaxed">{host.name}</span>
                <span className="mt-3 break-all text-sm font-medium text-brand-red underline underline-offset-4">{host.logo === "oneheart" ? "Visit Facebook page" : new URL(host.href).hostname.replace(/^www\./, "")}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-brand-gold bg-brand-gold/50 px-6 py-8 text-center sm:px-10">
        <h3 className="text-2xl font-bold">With Heartfelt Thanks to Our Sponsors</h3>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-brand-ink/85">Thank you to all the sponsors who supported our 2026 Raleigh event. Your generosity helped bring our community together to celebrate Asian food, culture, and traditions.</p>
        <RaleighSponsors />
        <Link href="/sponsors" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-red px-5 py-3 font-semibold text-white hover:bg-brand-red/90">Support the Next Celebration</Link>
      </div>
    </section>
  );
}
