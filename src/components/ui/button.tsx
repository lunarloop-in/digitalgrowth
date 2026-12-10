import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-foreground text-background hover:bg-foreground/90 shadow-sm hover:-translate-y-0.5 active:translate-y-[1px]",
        amber:
          "bg-amber text-foreground border border-foreground/90 editorial-card-offset-sm hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#181715] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        outline:
          "border border-neutral-900 bg-white text-neutral-900 shadow-[3px_3px_0px_#141413] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-amber-300/30 hover:shadow-[5px_5px_0px_#141413] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#141413]",
        ghost: "text-foreground hover:bg-foreground/6 active:bg-foreground/10",
        link: "text-foreground underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-[44px] h-11 px-6 py-2.5",
        sm: "min-h-[44px] sm:min-h-0 h-11 sm:h-9 px-4 text-xs",
        lg: "min-h-[48px] h-12 px-7 text-base",
        icon: "min-h-[44px] min-w-[44px] h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Primary interactive button built with Radix Slot and editorial agency styling.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
