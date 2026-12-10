import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, TrendingUp } from "lucide-react";
import { LOCAL_CASE_STUDIES, type LocalCaseStudy } from "@/lib/agency-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { Button } from "@/components/ui/button";
import { DeliverableChip } from "@/components/ui/deliverable-chip";
import { SectionTag, type SectionTagProps } from "@/components/ui/section-tag";

const CATEGORY_TAG_VARIANT: Record<
  LocalCaseStudy["accentBg"],
  NonNullable<SectionTagProps["variant"]>
> = {
  teal: "mint",
  peach: "peach",
  amber: "amber",
};

/**
 * Alternating editorial showcase highlighting real multi-district client outcomes.
 */
export function LocalResultsShowcase() {
  return (
    <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900/75">
                Local Proof &amp; Results
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                See How Neighborhood Feeds Turn Into Real Revenue
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="group w-full shrink-0 justify-center sm:w-auto"
            >
              <Link href="#book-call">
                Request Your Local Audit
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>
        </Reveal>

        <div className="space-y-10 sm:space-y-12 lg:space-y-16">
          {LOCAL_CASE_STUDIES.map((study, index) => {
            const isReversed = index % 2 === 1;

            return (
              <Reveal key={study.id} delay={0.05}>
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
                  {/* Text Column */}
                  <div
                    className={cn(
                      "order-2 space-y-4 lg:col-span-5",
                      isReversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <SectionTag variant={CATEGORY_TAG_VARIANT[study.accentBg]}>
                      {study.category}
                    </SectionTag>

                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
                      {study.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {study.summary}
                    </p>

                    <ul className="flex flex-wrap items-center gap-2 pt-0.5">
                      {study.deliverables.map((item) => (
                        <DeliverableChip key={item} label={item} />
                      ))}
                    </ul>

                    <div className="pt-1">
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="group w-full justify-center sm:w-auto"
                      >
                        <Link href="#book-call">
                          Get Similar Results
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Editorial Showcase Media Card Column */}
                  <div
                    className={cn(
                      "order-1 lg:col-span-7",
                      isReversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <TiltCard maxTiltDeg={4}>
                      <div className="rounded-3xl border border-neutral-900 bg-white p-3.5 shadow-[4px_4px_0px_#141413] transition-transform duration-300 hover:-translate-y-1">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-900/10">
                          <Image
                            src={study.imageSrc}
                            alt={study.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 580px"
                            className={cn(
                              "object-cover transition-transform duration-500 hover:scale-[1.03]",
                              study.id === "crestview-dental" ? "object-top" : "object-center"
                            )}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent"
                          />

                          {/* Top-Left Smoked-Glass Location Pill */}
                          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-neutral-950/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                            <MapPin className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
                            {study.district}
                          </span>

                          {/* Bottom-Right High-Contrast Editorial Outcome Badge */}
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-neutral-900 bg-white/95 py-1 pl-1.5 pr-3 text-xs font-bold tracking-tight text-neutral-950 shadow-[2px_2px_0px_#141413] backdrop-blur-md">
                            <span
                              aria-hidden="true"
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
                            >
                              <TrendingUp className="h-3 w-3 stroke-[2.5]" />
                            </span>
                            <span>{study.metricBadge}</span>
                          </span>
                        </div>

                        {/* 3-Column KPI Bento Footer */}
                        <div className="mt-3 grid grid-cols-3 gap-1.5 min-[390px]:gap-2 sm:gap-2.5">
                          <div className="flex flex-col justify-between rounded-xl border border-neutral-900/12 bg-[#FAF8F5] p-2 sm:p-3">
                            <p className="text-[10px] font-medium text-neutral-500 sm:text-[11px]">
                              Local Reach
                            </p>
                            <p className="mt-1 font-display text-base font-bold tracking-tight text-neutral-950 tabular-nums sm:text-xl">
                              {study.mockStats.reach.value}
                            </p>
                            <p className="text-[10px] font-medium leading-tight text-neutral-700 sm:text-xs">
                              {study.mockStats.reach.label}
                            </p>
                          </div>
                          <div className="flex flex-col justify-between rounded-xl border border-neutral-900/12 bg-[#FAF8F5] p-2 sm:p-3">
                            <p className="text-[10px] font-medium text-neutral-500 sm:text-[11px]">
                              Profile Intent
                            </p>
                            <p className="mt-1 font-display text-base font-bold tracking-tight text-neutral-950 tabular-nums sm:text-xl">
                              {study.mockStats.visits.value}
                            </p>
                            <p className="text-[10px] font-medium leading-tight text-neutral-700 sm:text-xs">
                              {study.mockStats.visits.label}
                            </p>
                          </div>
                          <div className="flex flex-col justify-between rounded-xl border border-neutral-900/15 bg-[#D7ECE7]/55 p-2 sm:p-3">
                            <p className="text-[10px] font-semibold text-emerald-900/75 sm:text-[11px]">
                              Conversions
                            </p>
                            <p className="mt-1 font-display text-base font-bold tracking-tight text-emerald-950 tabular-nums sm:text-xl">
                              {study.mockStats.bookings.value}
                            </p>
                            <p className="text-[10px] font-semibold leading-tight text-emerald-900 sm:text-xs">
                              {study.mockStats.bookings.label}
                            </p>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
