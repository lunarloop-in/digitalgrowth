import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, MapPin, Sparkles } from "lucide-react";
import { IMPACT_STATS } from "@/lib/agency-data";
import { AnimatedStat } from "@/components/motion/AnimatedStat";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { Button } from "@/components/ui/button";

const DISTRICT_HUBS = [
  { name: "Northside", lift: "+140% Walk-ins", tone: "bg-teal" },
  { name: "Oakridge", lift: "62 Bookings/mo", tone: "bg-peach" },
  { name: "Midtown", lift: "4.2x Local Reach", tone: "bg-surface" },
  { name: "Waterfront", lift: "+218 Map Taps", tone: "bg-teal" },
] as const;

const ACTIVE_CREATORS = [
  { src: "/images/team-maya.jpg", alt: "Maya Lin" },
  { src: "/images/team-jordan.jpg", alt: "Jordan Okafor" },
  { src: "/images/team-sofia.jpg", alt: "Sofia Alvarez" },
] as const;

const CAPACITY_SEGMENTS = 12;
const FILLED_SEGMENTS = 11;

/**
 * High-contrast Sunlit Amber band featuring the expanded Multi-District Coverage dashboard and animated stats.
 */
export function ServicesSnapshot() {
  return (
    <section className="border-y border-foreground bg-amber py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive 3D Multi-District Coverage Dashboard */}
          <div className="lg:col-span-6">
            <Reveal>
              <TiltCard maxTiltDeg={5}>
                <div className="rounded-3xl border border-neutral-900 bg-white p-4 shadow-[5px_5px_0px_#141413] sm:p-7">
                  {/* Top Header */}
                  <div className="flex items-center justify-between gap-2.5 border-b border-neutral-200/80 pb-4 sm:gap-3">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-900 bg-amber">
                        <Compass className="h-4.5 w-4.5 text-neutral-900" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-base font-bold text-neutral-900">
                          Multi-District Coverage
                        </p>
                        <p className="text-xs text-neutral-600">
                          On-site local creator network &bull;{" "}
                          <span className="whitespace-nowrap">6 active zones</span>
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      Live
                    </span>
                  </div>

                  {/* 2x2 District Metric Tiles */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
                    {DISTRICT_HUBS.map((hub) => (
                      <div
                        key={hub.name}
                        className={`rounded-2xl border border-neutral-900/80 ${hub.tone} p-2.5 transition-transform duration-200 hover:-translate-y-0.5 min-[390px]:p-3 sm:p-3.5`}
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{hub.name}</span>
                        </div>
                        <p className="mt-2 font-display text-xs font-extrabold text-neutral-900 min-[390px]:text-[13px] sm:text-sm">
                          {hub.lift}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Interior Telemetry Strip: Monthly Shoot Capacity */}
                  <div className="mt-4 rounded-xl border border-neutral-200/80 bg-neutral-50 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-neutral-900 tabular-nums">
                        Monthly Shoot Capacity: <span className="text-emerald-700">92% Booked</span>
                      </p>

                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-1.5">
                          {ACTIVE_CREATORS.map((creator) => (
                            <div
                              key={creator.alt}
                              className="relative h-5.5 w-5.5 overflow-hidden rounded-full border border-white ring-1 ring-neutral-900/15"
                            >
                              <Image
                                src={creator.src}
                                alt={creator.alt}
                                fill
                                sizes="22px"
                                className="object-cover object-top"
                              />
                            </div>
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-neutral-600">
                          3 on-site creators active
                        </span>
                      </div>
                    </div>

                    {/* Segmented Emerald Progress Bar */}
                    <div aria-hidden="true" className="mt-2.5 grid grid-cols-12 gap-1">
                      {Array.from({ length: CAPACITY_SEGMENTS }).map((_, index) => (
                        <span
                          key={index}
                          className={
                            index < FILLED_SEGMENTS
                              ? "h-1.5 rounded-full bg-emerald-500"
                              : "h-1.5 rounded-full bg-neutral-200"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* Footer Strip */}
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-neutral-200/80 bg-background px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-900">
                      <Sparkles className="h-3.5 w-3.5 text-neutral-900" aria-hidden="true" />
                      Includes IG, TikTok, FB &amp; Google Maps
                    </span>
                    <Link
                      href="/services"
                      className="group inline-flex shrink-0 items-center gap-1 font-bold text-neutral-900 underline underline-offset-4 hover:text-neutral-700"
                    >
                      <span>Details</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* Right Impact Metrics Column with Scroll-Triggered Count-Up */}
          <div className="lg:col-span-6">
            <Reveal delay={0.05}>
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900/75">
                  Why Local Brands Choose Us
                </p>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                  Built Specifically for Multi-District Local Growth
                </h2>
              </div>
            </Reveal>

            <div className="mt-6 space-y-6">
              {IMPACT_STATS.map((stat, index) => (
                <Reveal key={stat.label} delay={0.08 * (index + 1)}>
                  <div className="flex flex-col gap-2 border-b border-neutral-900/15 pb-5 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6">
                    <AnimatedStat
                      value={stat.value}
                      className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 tabular-nums sm:w-28 sm:shrink-0 sm:text-5xl"
                    />
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-neutral-900">
                        {stat.label}
                      </h3>
                      <p className="text-sm leading-relaxed text-neutral-900/85">{stat.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.28}>
              <div className="mt-6">
                <Button asChild size="lg" className="w-full justify-center sm:w-auto">
                  <Link href="/services">
                    Explore Monthly Packages &amp; Services
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
