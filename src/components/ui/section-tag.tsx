import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionTagVariants = cva(
  "pointer-events-none inline-flex select-none items-center gap-1.5 rounded-full border border-neutral-900/15 px-3 py-1 text-xs font-semibold tracking-tight text-neutral-800 shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
  {
    variants: {
      variant: {
        mint: "bg-[#D7ECE7]",
        peach: "bg-[#F7DDD2]",
        amber: "bg-[#F7DC9A]",
        ivory: "bg-[#FAF8F5]",
      },
    },
    defaultVariants: {
      variant: "ivory",
    },
  }
);

export interface SectionTagProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof sectionTagVariants> {}

/**
 * Non-interactive informational category and section tag with hairline border and soft tint.
 */
export function SectionTag({ className, variant, ...props }: SectionTagProps) {
  return <span className={cn(sectionTagVariants({ variant }), className)} {...props} />;
}
