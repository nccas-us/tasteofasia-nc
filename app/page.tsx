import { RaleighAcknowledgments } from "@/components/site/raleigh-acknowledgments";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/site/social-icons";
import { SITE, SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  UtensilsCrossed,
  Music,
  Palette,
  Users,
  Heart,
  Megaphone,
} from "lucide-react";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { images: [{ url: "/images/festival-2026/cultural-banners.webp", width: 1800, height: 1013, alt: "Asian cultural banners at Taste of Asia NC 2026" }] } };

const SOCIAL_ICONS = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
} as const;

const ACTIVITIES = [
  {
    icon: UtensilsCrossed,
    image: "street-food",
    alt: "Vendors preparing food under a festival tent",
    title: "Asian Cuisine",
    description:
      "Savor dishes from across Asia — street food, traditional recipes, and fusion creations from local vendors.",
  },
  {
    icon: Music,
    image: "cultural-performance",
    alt: "Cultural dancers performing on stage",
    title: "Live Performances",
    description:
      "Enjoy dance, music, martial arts demonstrations, and cultural performances on the main stage.",
  },
  {
    icon: Palette,
    image: "festival-bazaar",
    alt: "Visitors exploring a colorful festival market stall",
    title: "Art & Culture",
    description:
      "Explore cultural exhibits, crafts, and activities celebrating the diversity of Asian heritage.",
  },
  {
    icon: Users,
    image: "family-moments",
    alt: "A family enjoying the festival together",
    title: "Family Fun",
    description:
      "A welcoming, family-friendly festival with activities for all ages.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-12 text-white md:py-20"
        style={{
          background: "linear-gradient(120deg, #8D241E 0%, #B43B20 55%, #C65A21 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(ellipse at 30% 20%, rgba(247,197,68,0.35) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(237,117,26,0.4) 0%, transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="inline-flex rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Culture · Cuisine · Community</p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl">Taste of Asia<span className="text-brand-gold">:</span><br /><span className="mt-4 block whitespace-nowrap text-[clamp(1rem,4.3vw,2rem)] leading-tight text-brand-gold lg:text-[clamp(1rem,2.35vw,1.75rem)]">Culture · Cuisine · Community</span></h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">Celebrating Asian food, traditions, and the people who bring North Carolina together.</p>
              <p className="mt-6 border-l-4 border-brand-gold pl-4 text-base leading-relaxed text-white/90"><span className="font-semibold text-brand-gold">敬请期待 · May 2027</span><br />{SITE.location}<br />Exact date &amp; time TBD</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#festival-highlights" className={cn(buttonVariants({ size: "lg" }), "bg-brand-gold text-brand-ink hover:bg-brand-gold/90")}>Explore Festival Highlights</a>
                <Link href="/contact" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white")}>Stay Connected</Link>
                <a href="#raleigh-thanks" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-white underline underline-offset-4">2026 Co-hosts &amp; Sponsors</a>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <span className="text-sm text-white/75">Follow the festival</span>
                {SOCIAL_LINKS.map((social) => { const Icon = SOCIAL_ICONS[social.name]; return <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${social.name}`} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Icon className="h-5 w-5" /></a>; })}
              </div>
            </div>
            <figure className="overflow-hidden rounded-[2rem] border-[6px] border-brand-gold/90 bg-brand-cream shadow-2xl lg:rotate-2">
              <Image src="/images/festival-2026/cultural-banners.webp" alt="A row of Taste of Asia cultural banners representing Asian countries beside a red carpet at Moore Square" width={1800} height={1013} sizes="(max-width: 1023px) 100vw, 580px" preload className="h-auto w-full" />
              <figcaption className="flex flex-wrap justify-between gap-2 px-5 py-4 text-sm font-semibold text-brand-ink"><span>Celebrating together at Moore Square</span><span className="text-brand-red">October 3, 2026</span></figcaption>
            </figure>
          </div>
          <div className="mt-12 border-t border-white/25 pt-8">
            <h2 className="text-2xl font-bold">Two cities. One shared celebration.</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <Link href="/venues/raleigh" className="group rounded-2xl border border-brand-gold/30 bg-brand-cream p-7 text-brand-ink shadow-lg transition-transform hover:-translate-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-red">2026 Festival · October 3</p>
                <h3 className="mt-3 text-2xl font-bold">Moore Square, Raleigh NC Venue</h3>
                <p className="mt-3 leading-relaxed text-brand-ink/80">Parking, vendor information, booth map, and stage program — all in one place.</p>
                <span className="mt-5 inline-block font-bold text-brand-red group-hover:underline">Explore Raleigh Venue →</span>
              </Link>
              <Link href="/venues/cary" className="group rounded-2xl border border-brand-gold/60 bg-brand-gold p-7 text-brand-ink shadow-lg transition-transform hover:-translate-y-1">
                <p className="text-xs font-bold uppercase tracking-widest">May 2027 · Downtown Cary Park</p>
                <h3 className="mt-3 text-2xl font-bold">Cary NC Venue</h3>
                <p className="mt-3 leading-relaxed">Coming soon. Exact date, time, parking, and vendor details will be announced.</p>
                <span className="mt-5 inline-block font-bold text-brand-red group-hover:underline">Discover What’s Next →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section className="py-10 md:py-12">
        <RaleighAcknowledgments />
      </Section>

      {/* Festival photography */}
      <Section id="festival-highlights" className="scroll-mt-20">
        <p className="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-brand-red">The sights. The smiles. The flavors.</p>
        <SectionHeading>2026 Festival Highlights</SectionHeading>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">From fresh flavors to joyful performances: relive October 3, 2026 at Moore Square in Raleigh.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { image: "street-food", title: "Fresh from the festival kitchen", alt: "Food vendors preparing dishes together beneath a red canopy" },
            { image: "cultural-performance", title: "Culture takes the stage", alt: "Dancers in yellow costumes performing outdoors at Moore Square" },
            { image: "festival-bazaar", title: "Little discoveries, lasting memories", alt: "Festival visitors browsing colorful accessories at a market stall" },
            { image: "festival-flavors", title: "Good food, great company", alt: "Two visitors enjoying festival food together on a park bench" },
            { image: "lion-dance", title: "Traditions in motion", alt: "A yellow lion dance costume on the festival stage" },
            { image: "family-moments", title: "A day to share", alt: "A family smiling together for a photo at the festival" },
            { image: "cultural-parade", title: "A celebration in every color", alt: "Festival participants in bright traditional clothing gathered near the stage" },
            { image: "festival-crowd", title: "A gathering for everyone", alt: "Festival visitors gathered on the lawn among vendor tents" },
            { image: "festival-joy", title: "The joy of being together", alt: "Two smiling festival participants in yellow traditional clothing" },
          ].map((photo) => <figure key={photo.image} className="group overflow-hidden rounded-2xl border border-orange-200/70 bg-white shadow-sm transition-shadow hover:shadow-lg"><a href={`/images/festival-2026/${photo.image}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`View photo: ${photo.title} (opens in a new tab)`}><Image src={`/images/festival-2026/${photo.image}.webp`} alt={photo.alt} width={1000} height={667} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 390px" className="aspect-[3/2] w-full object-cover transition-transform duration-300 hover:scale-[1.03]" /></a><figcaption className="border-t-4 border-brand-gold px-5 py-4 font-semibold text-brand-ink">{photo.title}</figcaption></figure>)}
        </div>
      </Section>

      {/* About */}
      <Section>
        <div className="animate-fade-in-up">
          <SectionHeading>About the Festival</SectionHeading>
          <div className="glass rounded-2xl p-8 mt-6">
            <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-brand-ink/70">
              {SITE.description}
            </p>
          </div>
        </div>
      </Section>

      {/* Activities */}
      <Section>
        <SectionHeading>What to Expect</SectionHeading>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
          {ACTIVITIES.map((a) => (
            <div key={a.title} className="card-hover overflow-hidden rounded-2xl border border-orange-200/70 bg-white text-left">
              <Image src={`/images/festival-2026/${a.image}.webp`} alt={a.alt} width={1200} height={800} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 280px" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6"><a.icon aria-hidden="true" className="h-7 w-7 text-brand-orange" />
              <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {a.description}
              </p></div>
            </div>
          ))}
        </div>
      </Section>

      {/* Get Involved CTAs */}
      <Section>
        <SectionHeading>Get Involved</SectionHeading>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
          <CallToActionCard
            icon={UtensilsCrossed}
            title="Become a Vendor"
            description="Learn about vendor opportunities and how to take part in the festival."
            href="/vendors"
            cta="Explore Vendor Information"
          />
          <CallToActionCard
            icon={Megaphone}
            title="Perform on Stage"
            description="Showcase your cultural performance, dance, music, or martial arts."
            href="/performances"
            cta="Explore Performances"
          />
          <CallToActionCard
            icon={Heart}
            title="Become a Sponsor"
            description="Support the festival and connect with a diverse, family-friendly audience."
            href="/sponsors"
            cta="Learn More"
          />
        </div>
      </Section>

      {/* Contact CTA */}
      <section className="relative overflow-hidden py-16 text-center text-white md:py-24"
        style={{
          background: "linear-gradient(120deg, #8D241E 0%, #B43B20 55%, #C65A21 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, rgba(249,168,37,0.3) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-4 animate-fade-in-up">
          <SectionHeading className="text-white">
            Questions? Get in Touch
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Whether you have questions about attending, vending, performing, or
            sponsoring, we&apos;d love to hear from you.
          </p>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 glass-btn !bg-brand-gold/80 text-brand-ink !border-brand-gold/30 hover:!bg-brand-gold transition-all duration-300 hover:scale-105"
            )}
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

function CallToActionCard({
  icon: Icon,
  title,
  description,
  href,
  cta,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="glass card-hover flex flex-col rounded-2xl p-6">
      <Icon className="h-8 w-8 text-brand-gold" />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {description}
      </p>
      <Link
        href={href}
        className={cn(buttonVariants(), "mt-6 glass-btn !bg-brand-red/80 text-white !border-brand-red/20 hover:!bg-brand-red transition-all duration-300 hover:scale-[1.02]")}
      >
        {cta}
      </Link>
    </div>
  );
}
