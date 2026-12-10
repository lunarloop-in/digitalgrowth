"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  DISTRICT_SELECT_EVENT,
  FOOTER_DISTRICT_LINKS,
  type DistrictLinkItem,
} from "@/lib/agency-data";

/**
 * Interactive footer district links that smoothly scroll to #book-call and pre-select the district.
 */
export function FooterDistrictLinks() {
  const pathname = usePathname();

  const handleDistrictClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    district: DistrictLinkItem
  ) => {
    if (pathname !== "/") {
      return;
    }

    const target = document.getElementById("book-call");
    if (!target) {
      return;
    }

    event.preventDefault();
    window.history.replaceState(null, "", `/#book-call?district=${district.slug}`);
    window.dispatchEvent(
      new CustomEvent(DISTRICT_SELECT_EVENT, {
        detail: { slug: district.slug, district: district.optionValue },
      })
    );
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5 sm:gap-x-3 sm:gap-y-2">
      <span className="mr-1 inline-flex basis-full items-center gap-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-400 sm:basis-auto sm:min-h-[44px] sm:pb-0">
        <MapPin className="h-3.5 w-3.5 text-[#F3B94C]" aria-hidden="true" />
        <span>6+ Districts</span>
      </span>
      {FOOTER_DISTRICT_LINKS.map((district, index) => {
        const isLast = index === FOOTER_DISTRICT_LINKS.length - 1;
        const href =
          pathname === "/"
            ? `#book-call?district=${district.slug}`
            : `/#book-call?district=${district.slug}`;

        return (
          <span key={district.slug} className="inline-flex items-center gap-3">
            <Link
              href={href}
              onClick={(event) => handleDistrictClick(event, district)}
              className="group inline-flex min-h-[38px] items-center rounded-xs text-xs font-medium text-[#FAF8F5]/85 transition-colors duration-200 hover:text-[#F3B94C] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B94C] sm:min-h-[44px] sm:text-sm"
            >
              <span className="inline-flex items-center gap-1 border-b border-white/20 pb-0.5 transition-colors duration-200 group-hover:border-[#F3B94C]">
                <span>{district.label}</span>
                <ArrowUpRight
                  className="h-3 w-3 opacity-50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </span>
            </Link>
            {!isLast ? (
              <span className="hidden select-none text-[#F3B94C]/70 sm:inline" aria-hidden="true">
                •
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}
