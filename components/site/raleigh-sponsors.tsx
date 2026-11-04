import Image from "next/image";

const SPONSOR_TIERS = [
  { level: "Diamond Sponsor", symbol: "💎", sponsors: [{ name: "Hibachi 88", logo: "hibachi", href: "https://hibachi88.com" }] },
  { level: "Platinum Sponsor", symbol: "🥈", sponsors: [{ name: "iPearl", logo: "ipearl", href: "https://ipearl.com" }] },
  { level: "Bronze Sponsors", symbol: "⭐", sponsors: [{ name: "Yan Zhang CPA" }, { name: "YCL CPA" }, { name: "Szechuan Mansion Hotpot" }] },
] as const;

export function RaleighSponsors() {
  return (
    <div className="mt-7 text-left">
      <p className="text-center text-sm font-medium text-brand-ink/75">2026 Event Sponsors · As of 7/28</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {SPONSOR_TIERS.map((tier) => (
          <div key={tier.level} className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-bold text-brand-red"><span aria-hidden="true">{tier.symbol}</span>{tier.level}</h3>
            <ul className="mt-4 space-y-3 text-lg font-semibold text-brand-ink">
              {tier.sponsors.map((sponsor) => <li key={sponsor.name}>{"href" in sponsor ? <a href={sponsor.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 flex-col items-center underline decoration-brand-orange/60 underline-offset-4 hover:text-brand-red">{"logo" in sponsor && <span className="relative mb-3 block h-28 w-full"><Image src={`/images/partners/${sponsor.logo}.webp`} alt="" fill sizes="(max-width: 767px) 80vw, 320px" className="object-contain p-2" /></span>}<span>{sponsor.name}</span><span className="sr-only"> (opens in a new tab)</span></a> : <span className="inline-flex min-h-11 items-center">{sponsor.name}</span>}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
