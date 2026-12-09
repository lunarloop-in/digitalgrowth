import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DeliverableChipProps {
  label: string;
  className?: string;
}

/**
 * Tactile frosted-glass scope chip with a compact emerald checkmark badge.
 */
export function DeliverableChip({ label, className }: DeliverableChipProps) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-neutral-900/12 bg-white/75 px-3 py-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-900/25 hover:bg-white/95 whitespace-nowrap",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700"
      >
        <Check className="h-3 w-3 stroke-[2.5]" />
      </span>
      <span className="whitespace-nowrap text-xs font-medium tracking-tight text-neutral-800">
        {label}
      </span>
    </li>
  );
}
