import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  Check,
  MessageSquareHeart,
  Video,
} from "lucide-react";
import { CORE_VALUE_PILLARS, type ValuePillar } from "@/lib/agency-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { Button } from "@/components/ui/button";

const ACCENT_CARD_STYLES: Record<ValuePillar["accentBg"], string> = {
  teal: "bg-teal/75 hover:bg-teal/90",
  peach: "bg-peach/80 hover:bg-peach/95",
  amber: "bg-amber/80 hover:bg-amber/95",
};

function renderPillarIcon(iconName: ValuePillar["iconName"]) {
  switch (iconName) {
    case "video":
      return <Video className="h-4.5 w-4.5 text-neutral-900" aria-hidden="true" />;
    case "calendar":
      return <CalendarCheck className="h-4.5 w-4.5 text-neutral-900" aria-hidden="true" />;
    case "message":
      return <MessageSquareHeart className="h-4.5 w-4.5 text-neutral-900" aria-hidden="true" />;
  }
}

/**
 * Compact 3-column pastel editorial bento grid highlighting the agency's core local social pillars.
 */
export function ValueProps() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
              Why Local Social Matters
            </p>
            <h2 className="mx-auto mt-2.5 max-w-2xl font-display text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              Save Time Growing Your Business With Done-For-You Local Social
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-neutral-600 sm:text-base lg:max-w-3xl">
              We embed in your district, film real stories on-site, and manage every daily social
              touchpoint.
            </p>
          </div>
        </Reveal>

        <div className="relative mx-auto mt-9 flex max-w-5xl flex-col md:grid md:grid-cols-3 md:gap-7 lg:gap-11">
          {CORE_VALUE_PILLARS.map((pillar, index) => {
            const hasNext = index < CORE_VALUE_PILLARS.length - 1;
            return (
              <Fragment key={pillar.id}>
                <div className="group relative h-full">
                  <Reveal delay={index * 0.08} className="h-full">
                    <TiltCard maxTiltDeg={5}>
                      <article
                        className={cn(
                          "flex h-full flex-col justify-between rounded-2xl border border-neutral-900 p-5 shadow-[4px_4px_0px_#141413] transition-colors duration-200 lg:p-6",
                          ACCENT_CARD_STYLES[pillar.accentBg]
                        )}
                      >
                        <div>
                          <div className="mb-4 flex items-center justify-between gap-2">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-900 bg-white shadow-2xs">
                              {renderPillarIcon(pillar.iconName)}
                            </div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-900/70 lg:tracking-[0.14em]">
                              {pillar.kicker}
                            </span>
                          </div>

                          <h3 className="font-display text-lg font-bold tracking-tight text-neutral-900">
                            {pillar.title}
                          </h3>

                          <p className="mt-2 text-sm leading-snug text-neutral-900/85">
                            {pillar.description}
                          </p>
                        </div>

                        <ul className="mt-4 space-y-1.5 border-t border-neutral-900/10 pt-3.5 text-xs font-medium text-neutral-900">
                          {pillar.highlights.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-neutral-900/30 bg-white">
                                <Check className="h-2.5 w-2.5" aria-hidden="true" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </TiltCard>
                  </Reveal>

                  {hasNext ? (
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 left-full z-20 hidden -translate-y-1/2 items-center justify-center md:flex md:w-7 lg:w-11"
                    >
                      <div className="relative flex h-[1.5px] w-full items-center justify-center bg-neutral-900/35">
                        <span className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-[#141413] text-[#FAF8F5] transition-transform duration-200 group-hover:translate-x-0.5">
                          <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>

                {hasNext ? (
                  <div
                    aria-hidden="true"
                    className="relative mx-auto my-1 flex h-6 w-[1.5px] items-center justify-center bg-neutral-900/35 md:hidden"
                  >
                    <span className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-[#141413] text-[#FAF8F5]">
                      <ArrowDown className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                ) : null}
              </Fragment>
            );
          })}
        </div>

        <Reveal delay={0.18}>
          <div className="flex justify-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group mt-9 w-full justify-center sm:w-auto"
            >
              <Link href="/services">
                <span>See Full Service Breakdown</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
