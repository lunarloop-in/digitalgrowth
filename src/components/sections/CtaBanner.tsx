import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Button } from "@/components/ui/button";
import { SectionTag } from "@/components/ui/section-tag";

interface CtaBannerProps {
  eyebrow?: string;
  headline: string;
  description: string;
  ctaLabel?: string;
}

/**
 * Reusable high-contrast conversion banner driving subpage visitors to the Home booking section.
 */
export function CtaBanner({
  eyebrow = "Ready to Grow Across Your District?",
  headline,
  description,
  ctaLabel = "Book a Discovery Call",
}: CtaBannerProps) {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-foreground bg-amber p-6 sm:p-10 lg:p-12 editorial-card-offset">
            <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <SectionTag variant="ivory">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </SectionTag>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  {headline}
                </h2>
                <p className="text-sm leading-relaxed text-foreground/85 sm:text-base">
                  {description}
                </p>
              </div>

              <MagneticButton className="w-full shrink-0 sm:w-auto">
                <Button asChild size="lg" className="w-full justify-center sm:w-auto">
                  <Link href="/#book-call">
                    {ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
