"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface PlatformItem {
  id: "instagram" | "google" | "tiktok";
  label: string;
}

const PLATFORMS: PlatformItem[] = [
  { id: "instagram", label: "Instagram Reels" },
  { id: "google", label: "Google Business" },
  { id: "tiktok", label: "TikTok" },
];

function PlatformIcon({ id }: { id: PlatformItem["id"] }) {
  switch (id) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "google":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "tiktok":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
        >
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
  }
}

/**
 * Interactive single-row platform tag pills with minimal monochrome icons.
 */
export function HeroPlatformChips() {
  const [selected, setSelected] = React.useState<PlatformItem["id"] | null>(null);

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-1.5 min-[360px]:justify-between sm:justify-start sm:gap-2"
      role="group"
      aria-label="Managed local social platforms"
    >
      {PLATFORMS.map((platform) => {
        const isActive = selected === platform.id;
        return (
          <button
            key={platform.id}
            type="button"
            onClick={() => setSelected((prev) => (prev === platform.id ? null : platform.id))}
            aria-pressed={isActive}
            className={cn(
              "inline-flex min-h-[34px] items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2 text-[10.5px] font-medium tracking-tight transition-all duration-200 active:translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground min-[400px]:px-2.5 min-[400px]:text-[11px] sm:min-h-[36px] sm:gap-1.5 sm:px-3 sm:text-xs sm:tracking-normal",
              isActive
                ? "border-neutral-900 bg-neutral-900 text-white shadow-2xs"
                : "border-neutral-200/90 bg-white/80 text-neutral-700 shadow-2xs backdrop-blur-sm hover:border-neutral-300 hover:bg-white"
            )}
          >
            <PlatformIcon id={platform.id} />
            <span>{platform.label}</span>
          </button>
        );
      })}
    </div>
  );
}
