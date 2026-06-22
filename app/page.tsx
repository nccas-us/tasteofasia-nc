import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/site/section";
import { Countdown } from "@/components/site/countdown";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  UtensilsCrossed,
  Music,
  Palette,
  Users,
  Heart,
  Megaphone,
} from "lucide-react";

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
      <section className="relative bg-brand-ink py-24 text-center text-white md:py-36">
        <div className="mx-auto max-w-[1200px] px-4 animate-fade-in-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-gold">
            {SITE.eventDate}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
            {SITE.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            {SITE.tagline}
          </p>
          <p className="mt-2 text-sm text-white/60">{SITE.location}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/plan-your-visit"
              className={cn(buttonVariants({ size: "lg" }), "btn-press bg-brand-red text-white transition-all duration-200 hover:bg-white hover:text-brand-red hover:scale-105")}
            >
              Plan Your Visit
            </Link>
            <Link
              href="/vendor-registration"
              className={cn(buttonVariants({ size: "lg" }), "btn-press bg-brand-red text-white transition-all duration-200 hover:bg-white hover:text-brand-red hover:scale-105")}
            >
              Vendor Application
            </Link>
            <Link
              href="/performance-registration"
              className={cn(buttonVariants({ size: "lg" }), "btn-press bg-brand-red text-white transition-all duration-200 hover:bg-white hover:text-brand-red hover:scale-105")}
            >
              Performance Registration
            </Link>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <Section className="bg-white py-10 md:py-12">
        <div className="animate-fade-in-up">
          <Countdown />
        </div>
      </Section>

      {/* About */}
      <Section>
        <div className="animate-fade-in-up">
          <SectionHeading>About the Festival</SectionHeading>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-brand-ink/70">
            {SITE.description}
          </p>
        </div>
      </Section>

      {/* Activities */}
      <Section className="bg-white">
        <SectionHeading>What to Expect</SectionHeading>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
          {ACTIVITIES.map((a) => (
            <Card key={a.title} className="card-hover text-center">
              <CardContent className="pt-6">
                <a.icon className="mx-auto h-10 w-10 text-brand-red transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {a.description}
                </p>
              </CardContent>
            </Card>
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
      <Section className="bg-brand-ink text-center text-white">
        <div className="animate-fade-in-up">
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
              "mt-8 btn-press bg-brand-gold text-brand-ink transition-all duration-200 hover:bg-brand-gold/90 hover:scale-105"
            )}
          >
            Contact Us
          </Link>
        </div>
      </Section>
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
    <Card className="card-hover flex flex-col">
      <CardContent className="flex flex-1 flex-col pt-6">
        <Icon className="h-8 w-8 text-brand-gold" />
        <h3 className="mt-4 text-lg font-semibold">{title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">
          {description}
        </p>
        <Link
          href={href}
          className={cn(buttonVariants(), "mt-6 btn-press bg-brand-red transition-all duration-200 hover:bg-brand-red/90 hover:scale-[1.02]")}
        >
          {cta}
        </Link>
      </CardContent>
    </Card>
  );
}
