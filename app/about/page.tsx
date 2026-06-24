import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE.name} and our mission.`,
};

export default function AboutPage() {
  return (
    <Section>
      <SectionHeading>About {SITE.name}</SectionHeading>

      <div className="mx-auto mt-10 max-w-3xl space-y-8">
        {/* About */}
        <div className="glass rounded-2xl p-8 text-brand-ink/80 space-y-4">
          <p className="text-lg leading-relaxed">
            Taste of Asia is a multicultural festival celebrating the foods,
            traditions, arts, and entrepreneurial spirit of Asian communities.
            Featuring authentic cuisine, live cooking demonstrations, cultural
            performances, artisan vendors, and interactive exhibits, the festival
            brings together people of all backgrounds to experience the richness
            and diversity of Asia.
          </p>
          <p className="leading-relaxed">
            Hosted in cities across the region, Taste of Asia promotes cultural
            understanding, community engagement, and support for local businesses
            while creating memorable experiences for families and visitors of all
            ages.
          </p>
        </div>

        {/* Mission */}
        <div className="glass rounded-2xl p-8 text-brand-ink/80">
          <h3 className="text-xl font-bold text-brand-red">Our Mission</h3>
          <p className="mt-3 leading-relaxed">
            Taste of Asia promotes cultural understanding, community connection,
            and economic opportunity by showcasing the diverse foods, traditions,
            arts, and entrepreneurship of Asian communities through inclusive
            festivals and educational programs across multiple cities.
          </p>
        </div>

        {/* Vision */}
        <div className="glass rounded-2xl p-8 text-brand-ink/80">
          <h3 className="text-xl font-bold text-brand-gold">Our Vision</h3>
          <p className="mt-3 leading-relaxed">
            To create communities where people of all backgrounds connect, learn,
            and celebrate through the shared experiences of food, culture, and the
            arts.
          </p>
        </div>
      </div>
    </Section>
  );
}
