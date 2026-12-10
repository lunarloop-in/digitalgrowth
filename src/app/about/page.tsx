import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BarChart3, MapPin, ShieldCheck, Sparkles, Users } from "lucide-react";
import { CORE_VALUES, TEAM_MEMBERS, type CoreValue, type TeamMember } from "@/lib/agency-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Button } from "@/components/ui/button";
import { SectionTag } from "@/components/ui/section-tag";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the local strategists, filmmakers, and community managers helping multi-district businesses turn neighborhood attention into customers.",
};

function renderValueIcon(iconName: CoreValue["iconName"]) {
  switch (iconName) {
    case "mapPin":
      return <MapPin className="h-5 w-5 text-foreground" aria-hidden="true" />;
    case "barChart":
      return <BarChart3 className="h-5 w-5 text-foreground" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5 text-foreground" aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className="h-5 w-5 text-foreground" aria-hidden="true" />;
  }
}

const TEAM_AVATAR_STYLES: Record<TeamMember["accentBg"], string> = {
  teal: "bg-teal",
  peach: "bg-peach",
  amber: "bg-amber",
};

/**
 * Agency story, hyper-local philosophy, core differentiators, and team spotlight page.
 */
export default function AboutPage() {
  return (
    <>
      {/* About Hero & Mission */}
      <section className="border-b border-border bg-background py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <SectionTag variant="mint">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Our Local-First Agency Story</span>
                </SectionTag>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  Great Neighborhood Businesses Deserve Better Than Generic Agency Templates
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                  We started digitalgrowth after watching brilliant cafes, dental studios, and
                  boutique fitness founders burn money on distant agencies that never once stepped
                  foot inside their district. Real local trust requires real local presence.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="pt-1">
                  <MagneticButton className="w-full sm:w-auto">
                    <Button
                      asChild
                      variant="amber"
                      size="lg"
                      className="w-full justify-center sm:w-auto"
                    >
                      <Link href="/#book-call">
                        Meet Us on a 15-Min Call
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </MagneticButton>
                </div>
              </Reveal>
            </div>

            {/* Right Story Contrast Card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <TiltCard maxTiltDeg={5}>
                  <div className="rounded-3xl border border-foreground bg-peach/80 p-5 sm:p-7 editorial-card-offset space-y-5">
                    <h2 className="font-display text-xl font-extrabold text-foreground">
                      Why National Agencies Fail Local Businesses
                    </h2>
                    <div className="space-y-3">
                      <div className="rounded-2xl border border-foreground/15 bg-surface/90 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                          Cookie-Cutter Agencies
                        </p>
                        <p className="mt-1 text-sm text-foreground/85">
                          Stock graphics, out-of-state account managers, and vanity follower counts
                          that never walk into your storefront.
                        </p>
                      </div>
                      <div className="rounded-2xl border border-foreground bg-amber p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                          The digitalgrowth Way
                        </p>
                        <p className="mt-1 text-sm font-medium text-foreground">
                          Creators filming inside your actual location, district-specific hooks,
                          active DM triage, and Google Maps visibility.
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Differentiators */}
      <section className="bg-surface-muted/60 py-16 sm:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
                How We Operate
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Four Principles Behind Every District Campaign
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, index) => (
              <Reveal key={value.id} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-foreground bg-surface p-6 editorial-card-offset-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground bg-amber">
                    {renderValueIcon(value.iconName)}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Founder Spotlight */}
      <section className="bg-background py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
                The Team Behind Your Feed
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Real Creators &amp; Strategists Embedded in Your Community
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <Reveal key={member.id} delay={index * 0.08}>
                <TiltCard maxTiltDeg={4}>
                  <article className="flex h-full flex-col justify-between rounded-3xl border border-foreground bg-surface p-5 sm:p-7 editorial-card-offset">
                    <div>
                      <div className="flex items-center gap-4">
                        <div
                          className={cn(
                            "relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-foreground editorial-card-offset-sm",
                            TEAM_AVATAR_STYLES[member.accentBg]
                          )}
                        >
                          <Image
                            src={member.imageSrc}
                            alt={member.imageAlt}
                            fill
                            sizes="80px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-foreground">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-ink-muted">{member.role}</p>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-foreground/85">
                        {member.bio}
                      </p>
                    </div>

                    <div className="mt-6 space-y-2 border-t border-border pt-4 text-xs">
                      <p className="flex items-center gap-1.5 font-semibold text-foreground">
                        <MapPin className="h-3.5 w-3.5 text-emerald shrink-0" aria-hidden="true" />
                        <span>{member.districtsCovered}</span>
                      </p>
                      <p className="text-ink-muted">Focus: {member.specialty}</p>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Real Local People"
        headline="Let's Map Out Your Next 90 Days of Local Growth"
        description="Reserve a quick 15-minute discovery call to meet the team and walk through tailored content ideas for your neighborhood."
      />
    </>
  );
}
