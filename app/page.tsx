import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { Countdown } from "@/components/site/countdown";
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
  Map as MapIcon,
  CalendarDays,
  SquareParking,
  Download,
} from "lucide-react";

const SOCIAL_ICONS = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
} as const;

const ACTIVITIES = [
  {
    icon: UtensilsCrossed,
    title: "Asian Cuisine",
    description:
      "Savor dishes from across Asia — street food, traditional recipes, and fusion creations from local vendors.",
  },
  {
    icon: Music,
    title: "Live Performances",
    description:
      "Enjoy dance, music, martial arts demonstrations, and cultural performances on the main stage.",
  },
  {
    icon: Palette,
    title: "Art & Culture",
    description:
      "Explore cultural exhibits, crafts, and activities celebrating the diversity of Asian heritage.",
  },
  {
    icon: Users,
    title: "Family Fun",
    description:
      "A welcoming, family-friendly festival with activities for all ages.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 text-center text-white md:py-20"
        style={{
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #1F2937 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(ellipse at 30% 20%, rgba(198,40,40,0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(249,168,37,0.2) 0%, transparent 50%)",
          }}
        />
        <div className="absolute right-4 top-4 z-10 flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20 backdrop-blur md:right-6 md:top-6">
          <span className="hidden text-sm font-medium text-white sm:inline">Follow Us on</span>
          {SOCIAL_LINKS.map((social) => {
            const Icon = SOCIAL_ICONS[social.name];
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${social.name}`}
                className="transition-all duration-200 hover:scale-110"
              >
                <Icon className="h-6 w-6" />
              </a>
            );
          })}
        </div>
        <div className="relative mx-auto max-w-[1200px] px-4 animate-fade-in-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-gold">
            {SITE.eventDate} &middot; {SITE.eventTime}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
            {SITE.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            {SITE.tagline}
          </p>
          <p className="mt-2 text-sm text-white/60">{SITE.location}</p>
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 text-left md:grid-cols-2 lg:grid-cols-3">
            <GuideCard
              icon={SquareParking}
              title="Parking Map"
              description="Eight public parking decks and lots around Moore Square, plus the GoRaleigh Station bus stop."
              href="/parking-map"
              cta="View Parking Map"
              pdf="/parking-map.pdf"
              className="md:col-span-2 lg:col-span-1"
            />
            <GuideCard
              icon={MapIcon}
              title="Booth Map & Vendor Directory"
              description="Find every food, bazaar, and food truck booth, plus First Aid, Information, and Check-in."
              href="/booth-map"
              cta="View Booth Map"
              pdf="/booth-map-with-directory.pdf"
            />
            <GuideCard
              icon={CalendarDays}
              title="Stage Performance Schedule"
              description="44 performances on the main stage, from the 11:00 AM opening ceremony to the grand finale."
              href="/program"
              cta="View Schedule"
              pdf="/performance-programs.pdf"
            />
          </div>
        </div>
      </section>

      {/* Countdown */}
      <Section className="py-10 md:py-12">
        <div className="glass rounded-2xl p-8 animate-fade-in-up">
          <Countdown />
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
            <div key={a.title} className="glass card-hover rounded-2xl p-6 text-center">
              <a.icon className="mx-auto h-10 w-10 text-brand-red" />
              <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {a.description}
              </p>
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
            description="Share your cuisine or products with the community. Apply to reserve your booth."
            href="/vendor-registration"
            cta="Vendor Application"
          />
          <CallToActionCard
            icon={Megaphone}
            title="Perform on Stage"
            description="Showcase your cultural performance, dance, music, or martial arts."
            href="/performance-registration"
            cta="Register Your Performance"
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
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #1F2937 100%)",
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

/** A Festival Day Guide card, styled for the dark hero background. */
function GuideCard({
  icon: Icon,
  title,
  description,
  href,
  cta,
  pdf,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  cta: string;
  pdf: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur transition-all duration-300 hover:bg-white/15", className)}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20">
          <Icon className="h-5 w-5 text-brand-gold" />
        </span>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      <p className="mt-3 flex-1 text-sm text-white/75">{description}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={href}
          className={cn(buttonVariants(), "glass-btn !bg-brand-red/80 text-white !border-brand-red/30 hover:!bg-brand-red transition-all duration-300 hover:scale-[1.02]")}
        >
          {cta}
        </Link>
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "gap-2 !border-white/30 !bg-transparent text-white hover:!bg-white/10 hover:text-white")}
        >
          <Download className="h-4 w-4" />
          Download PDF
        </a>
      </div>
    </div>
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
