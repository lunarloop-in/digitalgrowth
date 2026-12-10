"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, MapPin, Play, Quote, Star, X } from "lucide-react";
import { TESTIMONIALS, type TestimonialItem } from "@/lib/agency-data";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";

function WrittenReviewCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="rounded-2xl border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_#141413] transition-transform duration-200 hover:-translate-y-0.5 sm:p-6">
      {/* Top Author Row */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-neutral-900/15 bg-surface-muted">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-neutral-900">
              {item.clientName}
            </p>
            <p className="truncate text-xs text-neutral-500">
              {item.role}, {item.businessType}
            </p>
          </div>
        </div>
        <Quote className="h-5 w-5 shrink-0 text-neutral-300" aria-hidden="true" />
      </div>

      {/* Outcome & Rating Row */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-neutral-900/15 bg-[#F3B94C]/90 px-3 py-0.5 text-[11px] font-semibold text-neutral-950">
          {item.outcome}
        </span>
        <div
          className="flex items-center gap-0.5 text-amber-400"
          aria-label={`${item.rating} out of 5 stars`}
        >
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ))}
        </div>
      </div>

      {/* Review Copy */}
      <blockquote className="text-sm leading-relaxed text-neutral-700">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      {/* Bottom Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs">
        <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-[#FAF8F5] px-2.5 py-0.5 font-medium text-neutral-700">
          <MapPin className="h-3 w-3 text-neutral-600" aria-hidden="true" />
          {item.district}
        </span>
        <span className="font-medium text-neutral-400">Verified Client</span>
      </div>
    </article>
  );
}

function VideoStoryCard({
  item,
  onSelect,
}: {
  item: TestimonialItem;
  onSelect: (story: TestimonialItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Play client story from ${item.clientName}, ${item.businessType}`}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-neutral-900 text-left shadow-[4px_4px_0px_#141413] transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#141413] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 sm:aspect-[4/5]"
    >
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
      />

      {/* Top-Left Frosted Glass Play Button */}
      <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
        <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
      </div>

      {/* Top-Right Smoked Glass District Chip */}
      <div className="absolute right-4 top-4">
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <MapPin className="h-3 w-3 text-amber-300" aria-hidden="true" />
          {item.district}
        </span>
      </div>

      {/* Bottom Content Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
          {item.businessType}
        </p>
        <h3 className="font-display text-lg font-bold leading-snug text-white">{item.headline}</h3>
        <p className="mt-2 text-xs font-medium text-white/85">
          {item.clientName} &bull; {item.role}
        </p>
      </div>
    </button>
  );
}

/**
 * 6-card staggered 3-column Bento Masonry testimonial wall on mint-teal surface.
 */
export function Testimonials() {
  const [activeStory, setActiveStory] = React.useState<TestimonialItem | null>(null);

  const column1 = TESTIMONIALS.filter((item) => item.column === 1);
  const column2 = TESTIMONIALS.filter((item) => item.column === 2);
  const column3 = TESTIMONIALS.filter((item) => item.column === 3);

  const renderCard = (item: TestimonialItem) =>
    item.kind === "video" ? (
      <VideoStoryCard item={item} onSelect={setActiveStory} />
    ) : (
      <WrittenReviewCard item={item} />
    );

  const renderConversionCta = () => (
    <div className="flex flex-col items-center text-center">
      <Link
        href="#book-call"
        className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-neutral-900 bg-[#F3B94C] px-7 py-3.5 text-sm font-bold text-neutral-950 shadow-[4px_4px_0px_#141413] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#141413] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 sm:w-auto lg:px-5 lg:text-xs xl:px-7 xl:text-sm"
      >
        <span>Get Similar Results in Your District</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
      <p className="mt-3 text-xs font-medium text-neutral-900/75">
        Includes a free 15-min local profile &amp; content audit
      </p>
    </div>
  );

  return (
    <section className="border-y border-neutral-900 bg-[#B6D9D2] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-8 text-center sm:mb-11">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-neutral-900/75">
              What Our Local Partners Say
            </p>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              Real Outcomes From Business Owners in Your Districts
            </h2>
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:items-stretch">
          {/* Column 1: Video Card 1 + Text Card 2 */}
          <div className="flex flex-col gap-4 md:gap-5">
            {column1.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                {renderCard(item)}
              </Reveal>
            ))}
          </div>

          {/* Column 2: 3 Text Cards + Centered Desktop CTA */}
          <div className="flex flex-col gap-4 md:gap-5">
            {column2.map((item, idx) => (
              <Reveal key={item.id} delay={0.08 + idx * 0.06}>
                {renderCard(item)}
              </Reveal>
            ))}
            <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:items-center lg:justify-center lg:pt-2">
              <Reveal delay={0.2}>{renderConversionCta()}</Reveal>
            </div>
          </div>

          {/* Column 3: Paired side-by-side on md tablet, vertical stack on mobile & lg desktop */}
          <div className="flex flex-col gap-4 md:col-span-2 md:grid md:grid-cols-2 md:gap-5 lg:col-span-1 lg:flex lg:flex-col">
            {column3.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={0.14 + idx * 0.06}
                className={idx === column3.length - 1 ? "md:col-span-2 lg:col-span-1" : undefined}
              >
                {renderCard(item)}
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Conversion CTA */}
        <div className="mt-10 lg:hidden">
          <Reveal delay={0.18}>{renderConversionCta()}</Reveal>
        </div>
      </div>

      {/* Video Story Spotlight Modal */}
      <DialogPrimitive.Root
        open={Boolean(activeStory)}
        onOpenChange={(open) => {
          if (!open) {
            setActiveStory(null);
          }
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs" />
          <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-neutral-900 bg-white p-6 shadow-[6px_6px_0px_#141413] focus:outline-none">
            {activeStory ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      {activeStory.businessType} &bull; {activeStory.district}
                    </p>
                    <DialogPrimitive.Title className="mt-1 font-display text-xl font-extrabold text-neutral-900">
                      {activeStory.headline}
                    </DialogPrimitive.Title>
                  </div>
                  <DialogPrimitive.Close
                    aria-label="Close client story"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </DialogPrimitive.Close>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200">
                  <Image
                    src={activeStory.imageSrc}
                    alt={activeStory.imageAlt}
                    fill
                    sizes="(max-width: 640px) 92vw, 460px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-3 rounded-full bg-neutral-950/75 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
                    {activeStory.outcome}
                  </div>
                </div>

                <DialogPrimitive.Description className="text-sm leading-relaxed text-neutral-700">
                  &ldquo;{activeStory.quote}&rdquo;
                </DialogPrimitive.Description>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                  <p className="text-xs font-semibold text-neutral-600">
                    {activeStory.clientName} &mdash; {activeStory.role}
                  </p>
                  <Button asChild variant="amber" size="sm">
                    <Link href="#book-call" onClick={() => setActiveStory(null)}>
                      Book a Discovery Call
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            ) : null}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}
