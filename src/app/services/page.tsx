import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Layers, MapPin, Megaphone, Sparkles, Video } from "lucide-react";
import {
  DETAILED_SERVICES,
  PROCESS_STEPS,
  SERVICES_FAQS,
  type DetailedServicePillar,
} from "@/lib/agency-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionTag } from "@/components/ui/section-tag";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore done-for-you local social media production, daily management, community DM conversion, and geo-fenced local ad boosts.",
};

const SERVICE_SURFACE_STYLES: Record<DetailedServicePillar["accentBg"], string> = {
  teal: "bg-teal/65",
  peach: "bg-peach/75",
  amber: "bg-amber/75",
  surface: "bg-surface",
};

function renderServiceIcon(iconName: DetailedServicePillar["iconName"]) {
  switch (iconName) {
    case "video":
      return <Video className="h-5 w-5 text-foreground" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5 text-foreground" aria-hidden="true" />;
    case "mapPin":
      return <MapPin className="h-5 w-5 text-foreground" aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className="h-5 w-5 text-foreground" aria-hidden="true" />;
  }
}

/**
 * Detailed breakdown of local social media management offerings, workflow, and FAQs.
 */
export default function ServicesPage() {
  return (
    <>
      {/* Services Hero */}
      <section className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <Reveal>
              <SectionTag variant="amber">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Done-For-You Local Social Media</span>
              </SectionTag>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Everything Your Business Needs to Own the Local Feed
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                From on-site monthly Reels shoots to daily DM replies and Google Business updates,
                every deliverable is engineered to bring neighborhood customers through your doors.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    asChild
                    variant="amber"
                    size="lg"
                    className="w-full justify-center sm:w-auto"
                  >
                    <Link href="/#book-call">
                      Book a Discovery Call
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </MagneticButton>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full justify-center sm:w-auto"
                >
                  <Link href="#how-it-works">See Our 3-Step Process</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Service Pillars */}
      <section className="bg-background py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {DETAILED_SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.06}>
                <TiltCard maxTiltDeg={4}>
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-3xl border border-foreground p-5 sm:p-7 lg:p-8 editorial-card-offset",
                      SERVICE_SURFACE_STYLES[service.accentBg]
                    )}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <SectionTag variant="ivory">{service.badge}</SectionTag>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground bg-surface">
                          {renderServiceIcon(service.iconName)}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                          {service.title}
                        </h2>
                        <p className="text-sm font-semibold text-foreground/85">
                          {service.subtitle}
                        </p>
                        <p className="text-sm leading-relaxed text-foreground/80">
                          {service.description}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-foreground/15 bg-surface/90 p-4 sm:p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                          What&apos;s Included
                        </p>
                        <ul className="mt-3 space-y-2.5 text-sm text-foreground">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber border border-foreground">
                                <Check className="h-2.5 w-2.5" aria-hidden="true" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col items-start justify-between gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                      <span className="text-xs font-bold text-foreground">
                        {service.outcomeMetric}
                      </span>
                      <Button asChild size="sm" className="w-full justify-center sm:w-auto">
                        <Link href="/#book-call">
                          Include in My Plan
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (3-Step Process) */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-y border-foreground bg-teal/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-foreground/80">
                How It Works
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                From First Audit to Full-Feed Execution in 14 Days
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.stepNumber} delay={index * 0.08}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-foreground bg-surface p-6 editorial-card-offset">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-extrabold text-foreground">
                        {step.stepNumber}
                      </span>
                      <Badge variant="peach">{step.timeline}</Badge>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-border pt-4 text-xs font-semibold text-foreground">
                    {step.outputs.map((output) => (
                      <li key={output} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald shrink-0" aria-hidden="true" />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
                Common Questions
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Straight Answers Before We Hop on a Call
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Accordion type="single" collapsible className="mt-10 space-y-3">
              {SERVICES_FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Free 15-Min Social Audit"
        headline="Want a Custom Content Plan for Your District?"
        description="Book a 15-minute discovery call and we will audit your current Instagram, TikTok, and Google Business Profile live—with zero obligation."
      />
    </>
  );
}
