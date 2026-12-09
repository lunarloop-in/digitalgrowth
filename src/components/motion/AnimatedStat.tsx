"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

interface AnimatedStatProps {
  value: string;
  durationMs?: number;
  className?: string;
}

interface ParsedStat {
  target: number;
  decimals: number;
  suffix: string;
}

function parseStatValue(raw: string): ParsedStat {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, decimals: 0, suffix: raw };
  }
  const numericPart = match[1];
  const suffix = match[2] ?? "";
  const dotIndex = numericPart.indexOf(".");
  const decimals = dotIndex >= 0 ? numericPart.length - dotIndex - 1 : 0;
  return {
    target: Number.parseFloat(numericPart),
    decimals,
    suffix,
  };
}

function formatStat(current: number, decimals: number, suffix: string): string {
  return `${current.toFixed(decimals)}${suffix}`;
}

/**
 * Scroll-triggered count-up statistic honoring prefers-reduced-motion.
 */
export function AnimatedStat({ value, durationMs = 1200, className }: AnimatedStatProps) {
  const elementRef = React.useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const parsed = React.useMemo(() => parseStatValue(value), [value]);
  const [displayText, setDisplayText] = React.useState<string>(value);
  const hasAnimatedRef = React.useRef(false);

  React.useEffect(() => {
    if (prefersReduced || hasAnimatedRef.current || !elementRef.current) {
      return;
    }

    const node = elementRef.current;
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) {
          return;
        }
        hasAnimatedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();
        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = parsed.target * eased;
          setDisplayText(formatStat(current, parsed.decimals, parsed.suffix));

          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setDisplayText(value);
          }
        };

        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [durationMs, parsed.decimals, parsed.suffix, parsed.target, prefersReduced, value]);

  return (
    <span ref={elementRef} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{prefersReduced ? value : displayText}</span>
    </span>
  );
}
