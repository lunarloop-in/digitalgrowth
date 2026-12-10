import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Play,
  Star,
  TrendingUp,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TiltCard } from "@/components/motion/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { HeroPlatformChips } from "@/components/sections/HeroPlatformChips";

/**
 * Elevated two-column agency hero featuring candid documentary photography in a layered Bento Grid.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#FAF8F5] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      {/* Subtle warm atmospheric ambient highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-amber/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Typography & CTA Cluster */}
          <div className="space-y-5 sm:space-y-6 lg:col-span-6">
            <Reveal delay={0}>
              <div className="relative inline-block max-w-full">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-full bg-gradient-to-r from-emerald-400/15 via-amber-300/20 to-emerald-400/10 blur-xl"
                />
                <div className="relative inline-flex max-w-full items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-[11px] font-medium tracking-tight text-neutral-900 shadow-[0_4px_16px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:text-sm">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15"
                    aria-hidden="true"
                  />
                  <span className="leading-snug">
                    Active in 6+ Districts &bull; Local Social Media Management
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[52px]">
                Turn Local Scrolls Into{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">Foot Traffic</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 14"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-2.5 w-full text-[#F3B94C] sm:h-3"
                  >
                    <path
                      d="M3 10.5C58 3.5 148 2.5 217 8.5"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                &amp; Booked Visits.
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Done-for-you short-form video, daily posting, and Google Maps growth for
                restaurants, salons, and local service brands. Zero production effort for you.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    asChild
                    size="lg"
                    className="w-full justify-center border border-foreground bg-[#F3B94C] text-foreground editorial-card-offset-sm hover:bg-[#e9ad3c] hover:shadow-[4px_4px_0_0_#181715] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:w-auto"
                  >
                    <Link href="#book-call">
                      Book a Discovery Call
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </MagneticButton>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="group w-full justify-center sm:w-auto"
                >
                  <Link href="/services">
                    Explore Services
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-900/12 pt-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                  <Video
                    className="h-3.5 w-3.5 shrink-0 stroke-[1.75] text-neutral-900/70"
                    aria-hidden="true"
                  />
                  <span>Monthly on-site shoots included</span>
                </span>

                <span aria-hidden="true" className="hidden h-3.5 w-px bg-neutral-900/15 sm:block" />

                <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                  <Clock
                    className="h-3.5 w-3.5 shrink-0 stroke-[1.75] text-neutral-900/70"
                    aria-hidden="true"
                  />
                  <span>Free 15-min local profile audit</span>
                </span>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Layered Bento Grid Visual Showcase */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12} yOffset={22}>
              <div className="relative mx-auto max-w-xl">
                {/* Circular Vector Trust Stamp */}
                <div
                  aria-hidden="true"
                  className="absolute -right-5 -top-5 z-20 hidden h-[76px] w-[76px] items-center justify-center rounded-full border border-neutral-200 bg-[#FAF8F5]/95 shadow-md backdrop-blur-md sm:flex"
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full text-neutral-800 motion-safe:animate-[spin_24s_linear_infinite]"
                  >
                    <defs>
                      <path
                        id="multiDistrictStampPath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      />
                    </defs>
                    <text
                      fill="currentColor"
                      className="text-[8.6px] font-semibold uppercase tracking-[0.14em]"
                    >
                      <textPath href="#multiDistrictStampPath">
                        MULTI-DISTRICT GROWTH &bull; 6+ DISTRICTS &bull;&nbsp;
                      </textPath>
                    </text>
                  </svg>
                  <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-neutral-900 shadow-xs">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                </div>

                {/* Bento Container */}
                <div className="space-y-3.5 rounded-3xl border border-foreground/12 bg-white/70 p-3.5 sm:p-4 shadow-[0_24px_50px_-28px_rgba(24,23,21,0.22)] backdrop-blur-xs">
                  <div className="grid grid-cols-12 gap-3.5">
                    {/* Main Feature Card: On-Site Video Production */}
                    <div className="col-span-12 sm:col-span-6">
                      <TiltCard maxTiltDeg={4}>
                        <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-foreground/15 bg-surface shadow-sm sm:min-h-[388px]">
                          <Image
                            src="/images/hero-creator-venue.jpg"
                            alt="Smiling female social media creator holding a smartphone stabilizer filming behind the counter at a bustling neighborhood cafe"
                            fill
                            preload={true}
                            sizes="(max-width: 640px) 100vw, 320px"
                            className="object-cover object-center"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/15"
                          />

                          {/* Top Live Shoot Smoked-Glass Pill */}
                          <div className="absolute left-3 top-3">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-neutral-950/45 px-3.5 py-1.5 text-xs font-medium tracking-tight text-white shadow-[0_4px_12px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md">
                              <span className="relative flex h-2 w-2" aria-hidden="true">
                                <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                              </span>
                              Shoot in Progress
                            </span>
                          </div>

                          {/* Frosted Dark-Glass Media HUD Overlay */}
                          <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-neutral-950/55 p-3.5 text-white backdrop-blur-md">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                                <Play
                                  className="h-3 w-3 fill-amber-400 text-amber-400"
                                  aria-hidden="true"
                                />
                                48.2K views &bull; Northside
                              </span>
                              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 xl:px-2.5 xl:text-xs">
                                <TrendingUp className="h-3 w-3 shrink-0" aria-hidden="true" />
                                +140% Foot Traffic
                              </span>
                            </div>

                            {/* Media Scrubber Progress Bar with Playhead */}
                            <div
                              aria-hidden="true"
                              className="mt-3 h-1 w-full rounded-full bg-white/20"
                            >
                              <div className="relative h-full w-[68%] rounded-full bg-amber-400">
                                <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white shadow" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </div>

                    {/* Right Stack: Client Owner Card + Metrics Widget */}
                    <div className="col-span-12 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:col-span-6 sm:flex sm:flex-col sm:justify-between sm:gap-3.5">
                      {/* Client Feature Card: Local Owner Spotlight */}
                      <TiltCard maxTiltDeg={5}>
                        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/15 bg-white shadow-sm">
                          <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
                            <Image
                              src="/images/hero-owner-storefront.jpg"
                              alt="Smiling young Black male local cafe owner in a relaxed mustard-yellow work shirt inside his brick-and-plant storefront"
                              fill
                              preload={true}
                              sizes="(max-width: 640px) 50vw, 230px"
                              className="object-cover object-top"
                            />
                            <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5">
                              <span className="inline-flex items-center gap-1 rounded-full border border-white/75 bg-white/90 px-2 py-0.5 text-[10px] font-bold text-neutral-900 shadow-xs backdrop-blur-sm sm:px-2.5">
                                <Star
                                  className="h-2.5 w-2.5 fill-amber-400 text-amber-400 sm:h-3 sm:w-3"
                                  aria-hidden="true"
                                />
                                4.9 Google
                                <span className="hidden sm:inline">&nbsp;Profile</span>
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between border-t border-foreground/10 px-2.5 py-2 sm:px-3 sm:py-2.5">
                            <p className="truncate font-display text-[11px] font-bold text-foreground sm:text-xs">
                              Client: Northside Caf&eacute;
                            </p>
                          </div>
                        </div>
                      </TiltCard>

                      {/* Metrics & Performance Card */}
                      <div className="flex flex-1 flex-col justify-between gap-2.5 rounded-2xl border border-neutral-200/80 bg-white/90 p-3 shadow-xs sm:gap-3 sm:p-4">
                        {/* Card Header */}
                        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                          <div className="flex min-w-0 items-center gap-1 sm:gap-1.5">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                              aria-hidden="true"
                            />
                            <span className="truncate text-[11px] font-medium text-neutral-500 sm:text-xs">
                              Maps Intent
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 tabular-nums sm:px-2 sm:text-[11px]">
                            +24%
                          </span>
                        </div>

                        {/* Primary KPI Row */}
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-2">
                          <div className="flex flex-wrap items-baseline gap-x-1.5 whitespace-nowrap">
                            <span className="font-display text-xl font-bold tracking-tight text-neutral-950 tabular-nums sm:text-2xl">
                              +218
                            </span>
                            <span className="text-[11px] font-medium text-neutral-600 sm:text-xs">
                              Direction Taps
                            </span>
                          </div>

                          {/* Crisp Sparkline Chart with Gradient Fill */}
                          <svg
                            viewBox="0 0 80 32"
                            fill="none"
                            aria-hidden="true"
                            className="h-7 w-16 shrink-0 sm:h-8 sm:w-20"
                          >
                            <defs>
                              <linearGradient
                                id="mapsIntentSparkGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M2 27C12 24 18 17 28 18C38 19 45 11 55 9C63 7.5 69 5 76 3.5V31H2V27Z"
                              fill="url(#mapsIntentSparkGradient)"
                            />
                            <path
                              d="M2 27C12 24 18 17 28 18C38 19 45 11 55 9C63 7.5 69 5 76 3.5"
                              stroke="#10B981"
                              strokeWidth="2.25"
                              strokeLinecap="round"
                            />
                            <circle cx="76" cy="3.5" r="3" fill="#10B981" />
                          </svg>
                        </div>

                        {/* Card Footer */}
                        <div className="flex items-center justify-between border-t border-neutral-100 pt-2 text-[10px] text-neutral-500 sm:text-[11px]">
                          <span className="leading-tight tabular-nums">
                            This week &bull; Northside &amp; Midtown
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Platform Pills (Single Row Directly on Card Surface) */}
                  <div className="pt-0.5">
                    <HeroPlatformChips />
                  </div>

                  {/* Bottom Activity Ticker / Proof Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-foreground/12 bg-white px-4 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      </span>
                      Content Funnel Active &mdash; 48 localized bookings converted this month
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
