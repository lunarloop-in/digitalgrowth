import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { AGENCY_BRAND } from "@/lib/agency-data";
import { FooterDistrictLinks } from "@/components/layout/FooterDistrictLinks";

/**
 * Grounded dark-band footer with quick navigation and contact details.
 */
export function Footer() {
  return (
    <footer className="bg-dark-band text-dark-band-foreground border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber bg-amber text-foreground">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-5 w-5 text-foreground"
                >
                  <path
                    d="M4 17L10 11L14 14.5L20 7.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15.5 7.5H20V12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-background">
                {AGENCY_BRAND.name}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-background/75">
              {AGENCY_BRAND.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-background/60">
              Agency
            </h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center text-background/85 transition-colors hover:text-amber"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center text-background/85 transition-colors hover:text-amber"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center text-background/85 transition-colors hover:text-amber"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#book-call"
                  className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap font-semibold text-amber transition-colors hover:text-peach"
                >
                  Book a Discovery Call
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Districts & Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-background/60">
              Service Areas & Contact
            </h2>
            <FooterDistrictLinks />
            <div className="space-y-1 pt-1 text-sm text-background/80">
              <a
                href={`mailto:${AGENCY_BRAND.email}`}
                className="flex min-h-[44px] items-center gap-2 transition-colors hover:text-amber"
              >
                <Mail className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                <span>{AGENCY_BRAND.email}</span>
              </a>
              <p className="flex min-h-[44px] items-center gap-2">
                <Phone className="h-4 w-4 text-peach shrink-0" aria-hidden="true" />
                <span>{AGENCY_BRAND.phone}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-background/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 {AGENCY_BRAND.name}. Built for local &amp; regional businesses.</p>
          <div className="flex items-center gap-3">
            <Link
              href="/#book-call"
              aria-label="Follow us on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-background/75 transition-colors hover:border-amber hover:text-amber"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </Link>
            <Link
              href="/#book-call"
              aria-label="Connect on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-background/75 transition-colors hover:border-amber hover:text-amber"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
