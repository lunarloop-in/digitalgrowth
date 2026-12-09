"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { AGENCY_BRAND, NAV_ITEMS } from "@/lib/agency-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Sticky global navigation bar with active route state, magnetic CTA, and mobile drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleBookingClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (pathname === "/") {
      const target = document.getElementById("book-call");
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Agency Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-foreground bg-amber editorial-card-offset-sm transition-transform duration-200 group-hover:-translate-y-0.5">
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
          <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
            {AGENCY_BRAND.name}
          </span>
        </Link>

        {/* Center: Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-surface/80 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground",
                  isActive
                    ? "bg-foreground text-background shadow-xs"
                    : "text-ink-muted hover:bg-surface-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary Conversion CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <MagneticButton className="hidden sm:inline-flex">
            <Button asChild size="sm" className="h-10 px-5 text-xs sm:text-sm">
              <Link href="/#book-call" onClick={handleBookingClick}>
                Book a Discovery Call
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </MagneticButton>

          {/* Compact visible CTA on extra-small screens */}
          <Button asChild size="sm" className="h-9 px-3.5 text-xs sm:hidden">
            <Link href="/#book-call" onClick={handleBookingClick}>
              Book Call
            </Link>
          </Button>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="h-9 w-9 md:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader className="pb-6 border-b border-border">
                <SheetTitle className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-foreground" aria-hidden="true" />
                  {AGENCY_BRAND.name}
                </SheetTitle>
                <SheetDescription>{AGENCY_BRAND.districtsSummary}</SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 font-display text-base font-semibold transition-colors",
                        isActive
                          ? "border border-foreground bg-amber text-foreground editorial-card-offset-sm"
                          : "border border-transparent text-foreground hover:bg-surface-muted"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-border">
                <p className="mb-3 text-xs font-medium text-ink-muted">
                  Ready for consistent local growth without filming it yourself?
                </p>
                <Button asChild variant="amber" className="w-full">
                  <Link href="/#book-call" onClick={handleBookingClick}>
                    Book a Discovery Call
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
