import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-foreground/15 bg-surface text-foreground",
        amber: "border-foreground/20 bg-amber/80 text-foreground",
        teal: "border-foreground/20 bg-teal/70 text-foreground",
        peach: "border-foreground/20 bg-peach/80 text-foreground",
        dark: "border-dark-band bg-dark-band text-dark-band-foreground",
        outline: "border-foreground/25 bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

/**
 * Compact status or category pill badge.
 */
function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
