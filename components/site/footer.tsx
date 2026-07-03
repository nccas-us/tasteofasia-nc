import Link from "next/link";
import { SITE, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/site/social-icons";

const SOCIAL_ICONS = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
} as const;

export function Footer() {
  return (
    <footer className="glass-dark mt-8 rounded-t-3xl">
      <div className="mx-auto max-w-[1200px] px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-brand-gold">{SITE.name}</h3>
            <p className="mt-2 text-sm text-white/70">{SITE.tagline}</p>
            <p className="mt-4 text-sm text-white/70">
              {SITE.eventDate} &middot; {SITE.location}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
              Get Involved
            </h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/vendor-registration"
                  className="text-sm text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1"
                >
                  Vendor Application
                </Link>
              </li>
              <li>
                <Link
                  href="/performance-registration"
                  className="text-sm text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1"
                >
                  Performance Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
              Follow Us
            </h4>
            <div className="mt-3 flex gap-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE.name} on ${social.name}`}
                    className="text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <Link
            href="/auth/login"
            className="mt-3 inline-block text-sm text-white/50 underline transition-all duration-200 hover:text-white"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
