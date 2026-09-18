import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { PerformanceForm } from "@/components/forms/performance-form";
import {
  PERFORMANCE_REGISTRATION_CLOSED,
  PERFORMANCE_REGISTRATION_DEADLINE,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Performance Registration",
  description: "Register your performance group for Taste of Asia NC.",
};

export default function PerformanceRegistrationPage() {
  return (
    <Section>
      <SectionHeading>Performance Registration</SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        Join us in celebrating the rich cultures and traditions of Asia through
        music, dance, martial arts, cultural demonstrations, and other live
        performances. We welcome a wide variety of performances that highlight
        the beauty and diversity of Asian heritage.
      </p>

      <div className="mx-auto mt-6 max-w-2xl space-y-4 text-sm text-brand-ink">
        <div className="glass rounded-2xl border-brand-gold/30 p-5 text-center space-y-1">
          <p className="text-lg font-bold text-brand-red">
            Taste of Asia NC 2026
          </p>
          <p>
            <strong>Date:</strong> Oct 3, 2026 | 11:00 AM – 5:30 PM
          </p>
          <p>
            <strong>Location:</strong> Moore Square, Downtown Raleigh
          </p>
        </div>

        {PERFORMANCE_REGISTRATION_CLOSED ? (
          <div className="glass rounded-2xl border-brand-red/30 p-6 text-center space-y-3">
            <p className="text-lg font-bold text-brand-red">
              Performance Registration Is Closed for This Year
            </p>
            <p>
              The application deadline of {PERFORMANCE_REGISTRATION_DEADLINE}{" "}
              has passed, and we are no longer accepting performance
              applications for Taste of Asia NC 2026.
            </p>
            <p>
              Thank you to everyone who applied. We encourage interested groups
              to submit their application early next year — spots fill quickly,
              and applying ahead of the deadline gives your group the best
              chance at a preferred performance time.
            </p>
            <p>
              Questions? Email{" "}
              <a
                href="mailto:tasteofasia.nc@gmail.com"
                className="text-brand-red underline"
              >
                tasteofasia.nc@gmail.com
              </a>
              .
            </p>
          </div>
        ) : (
          <>
            <div className="glass rounded-2xl border-brand-red/30 p-5 text-center">
              <p className="font-semibold text-brand-red">
                Application Deadline: {PERFORMANCE_REGISTRATION_DEADLINE}
              </p>
            </div>

            <div className="glass rounded-2xl p-5 space-y-2">
              <p className="font-semibold text-brand-red">
                Important Note: Due to venue setup and scheduling limitations,
                there will be no on-site rehearsal before the performance.
              </p>
              <p>
                To help groups prepare in advance, the stage dimensions are{" "}
                <strong>29.5 ft wide × 23 ft deep</strong>. Please plan your
                routines accordingly.
              </p>
            </div>
          </>
        )}
      </div>

      {!PERFORMANCE_REGISTRATION_CLOSED && (
        <div className="mt-10">
          <PerformanceForm />
        </div>
      )}
    </Section>
  );
}
