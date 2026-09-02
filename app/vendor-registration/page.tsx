import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { VendorForm } from "@/components/forms/vendor-form";
import { getBoothMap } from "@/lib/actions/booth";
import { BOOTHS } from "@/lib/booth-map/geometry";
import { BOOTH_TYPES } from "@/lib/validators/vendor";
import { categoryForBoothType } from "@/lib/booth-map/rules";

export const metadata: Metadata = {
  title: "Vendor Registration",
  description: "Apply to become a vendor at Taste of Asia NC.",
};

export const dynamic = "force-dynamic";

export default async function VendorRegistrationPage({
  searchParams,
}: {
  searchParams: Promise<{ booth?: string }>;
}) {
  const booths = await getBoothMap();
  const { booth: requestedCode } = await searchParams;

  // A booth arriving in the query string is a convenience, never authority.
  // Anything unknown or already taken is ignored and the form renders as if
  // no parameter were present.
  const geo = requestedCode
    ? BOOTHS.find((b) => b.code === requestedCode)
    : undefined;
  const isFree =
    geo && (booths.find((b) => b.code === geo.code)?.status ?? "available") === "available";

  // Preset the 10' x 10' variant of that booth's category: it needs exactly
  // one cell, which is what the visitor clicked, so the arriving selection is
  // immediately valid.
  const defaultBoothType =
    isFree && geo
      ? (BOOTH_TYPES.find(
          (t) =>
            categoryForBoothType(t) === geo.category && t.includes("10' x 10'")
        ) ??
        BOOTH_TYPES.find((t) => categoryForBoothType(t) === geo.category) ??
        "")
      : "";

  const defaultBoothCodes = defaultBoothType && geo ? [geo.code] : [];

  return (
    <Section>
      <SectionHeading>Vendor Application</SectionHeading>

      {/* Event details */}
      <div className="mx-auto mt-6 max-w-3xl space-y-4 text-sm text-brand-ink">
        <div className="glass rounded-2xl border-brand-gold/30 p-5 text-center space-y-1">
          <p className="text-lg font-bold text-brand-red">
            Taste of Asia NC 2026
          </p>
          <p>
            <strong>Festival Date:</strong> Oct 3, 2026 Saturday | 11:00 AM –
            6:00 PM
          </p>
          <p>
            <strong>Venue:</strong> Moore Square
          </p>
          <p>
            <strong>Rain Date:</strong> October 4, 2026
          </p>
          <p>
            <strong>Host:</strong> Taste of Asia NC (TOA)
          </p>
        </div>

        <div className="glass rounded-2xl border-brand-red/30 p-5 text-center space-y-1">
          <p className="font-semibold text-brand-red">
            Vendor Application Deadline: August 25, 2026
          </p>
          <p className="font-semibold text-brand-red">
            Early Bird Deadline: July 31, 2026
          </p>
        </div>

        <div className="glass rounded-2xl p-5 space-y-3">
          <p className="font-semibold text-brand-red uppercase">
            Read carefully before signing up!
          </p>
          <p>
            The goal of this festival is to encourage and promote cross-cultural
            exchange in our community. This section is for
            Food/Bazaar/Vendors/Advertisers/Exhibitors.
          </p>
          <p>
            This application provides the information needed to review your
            participation request. Our team will contact you as soon as possible
            regarding your application status. Please feel free to email{" "}
            <a
              href="mailto:tasteofasia.nc@gmail.com"
              className="text-brand-red underline"
            >
              tasteofasia.nc@gmail.com
            </a>{" "}
            or call{" "}
            <a href="tel:919-760-0957" className="text-brand-red underline">
              919-760-0957
            </a>{" "}
            if you have questions.
          </p>
          <p className="font-medium">
            We look forward to welcoming you to one of our signature community
            events!
          </p>
        </div>

        {/* General Rules */}
        <div className="glass rounded-2xl p-5 space-y-3">
          <h2 className="text-lg font-bold text-brand-ink">General</h2>
          <ol className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-brand-red">
            <li>
              Please read all the details before signing up. This application is
              free of charge. Please provide complete and accurate information to
              help us review your application efficiently. Please check your
              email regularly for updates regarding your application.
            </li>
            <li>
              Access to water and electricity at Moore Square is limited, please
              plan to bring your own silent generator if needed. Bring your own
              tent, tables, chairs as well as weighted tent anchors (e.g.,
              sandbags). Stakes, metal pins, or any ground penetration are
              strictly prohibited. Food Trucks, please bring your Fire
              Extinguishers and Silent Power Generator.
              <p className="mt-2 font-semibold text-brand-red">
                Important Note: To maintain the quality and diversity of food
                offerings, food truck selection will be curated. Preference will
                be given to vendors offering authentic Asian cuisine.
              </p>
            </li>
            <li>
              Once you have registered, please wait for an acceptance email from
              TOA. Once accepted, please submit payment promptly to secure your
              space. Vendor spaces are confirmed on a First-paid, First-reserved
              basis!
            </li>
            <li>
              Due date for both registering and payment is{" "}
              <strong>Aug 25th</strong>. No exceptions.
            </li>
            <li>
              Space is limited and once you are accepted and have paid,{" "}
              <strong>no refunds</strong> will be issued. We turn down other
              people once we save your spot.
            </li>
            <li>Please make sure you answer every question.</li>
            <li>
              Applications are free — if approved you will receive an email with
              instructions for payment.{" "}
              <strong>
                Participation is confirmed once payment is received.
              </strong>{" "}
              We don&apos;t accept credit cards. We will only accept Zelle,
              PayPal, checks, cash, or money orders for vendor fees.
            </li>
            <li>
              Prices: Please see the booth type options below and select the one
              that applies.
            </li>
            <li>
              This is a friendly event that celebrates diversified culture and
              its welcoming spirit. Any confrontations or problems will be
              addressed immediately by the organizer. Arguments and negative
              behavior in public are not permitted during the event. TOA reserves
              the right to have the vendor removed from the grounds if behavior
              is deemed inappropriate. No refunds will be issued. Vendors
              engaging in disruptive, inappropriate, or aggressive behavior may
              be removed from the festival grounds by event staff and, if
              necessary, local law enforcement.
            </li>
            <li>
              We will be sending confirmations, invoices, and information by
              email. If you don&apos;t hear from us within a reasonable
              timeframe, please contact Jenny at{" "}
              <a
                href="mailto:tasteofasia.nc@gmail.com"
                className="text-brand-red underline"
              >
                tasteofasia.nc@gmail.com
              </a>{" "}
              or call{" "}
              <a href="tel:919-760-0957" className="text-brand-red underline">
                919-760-0957
              </a>
              .
            </li>
            <li>
              Please list all the items you will be selling in your application.
              Any deviation from the menu must be pre-approved. Selling a
              non-approved menu item the day of the event will result in a
              possible fine. Taste of Asia has the right to approve food items
              served during the event. Deviation from approved menus, deemed
              unapproved by audits, will result in dismissal on the spot. No
              exceptions.
            </li>
            <li>
              Vendors are required to be ready to serve food by{" "}
              <strong>11:00 AM</strong> and stay open until{" "}
              <strong>6:00 PM</strong>. Vendors are not allowed to pack up and
              leave before 6:00 PM.
            </li>
            <li>Vendors may not sell any alcoholic drinks.</li>
            <li>
              Please keep the area clean and restore it to its original condition
              after the event.
            </li>
            <li>
              The organizer reserves the right to assign vendor spots. If a
              vendor changes spots without permission, they will be escorted out
              of the festival.
            </li>
            <li>
              Taste of Asia reserves the right to require a Certificate of
              Insurance (COI) naming Taste of Asia and the City of Raleigh as
              Additional Insureds from any vendor whose products, equipment,
              cooking methods, or operations—including the use of propane or
              open flames—are determined to present an elevated level of risk.
            </li>
            <li>
              This event will take place <strong>rain or shine</strong>. The
              designated rain date is October 4, 2026.
            </li>
          </ol>
        </div>

        <div className="glass rounded-2xl border-brand-green/30 p-5 text-center text-sm">
          <p>
            In order to process your application, we will need a reliable contact
            email for your vendor. All important event information and updates
            will be sent to this email address.{" "}
            <strong>
              Please make sure your email address and mobile phone number are
              accurate.
            </strong>
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mt-10">
        <VendorForm
          booths={booths}
          defaultBoothType={defaultBoothType}
          defaultBoothCodes={defaultBoothCodes}
        />
      </div>
    </Section>
  );
}
