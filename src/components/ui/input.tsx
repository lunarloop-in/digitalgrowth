/*
 * From Uiverse.io by anniekoop - https://uiverse.io/anniekoop/nasty-impala-89
 * MIT License, Copyright (c) anniekoop (Annie Koop)
 */
import * as React from "react";
import { cn } from "@/lib/utils";

export const BRUTAL_FIELD_CLASSNAME =
  "w-full rounded-lg border-[1.5px] border-black bg-surface p-3.5 text-base text-foreground placeholder:text-ink-muted/65 shadow-[2.5px_3px_0_#000] outline-none transition-[box-shadow] duration-[250ms] ease-in-out focus:shadow-[5.5px_7px_0_#000] motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Accessible form input styled with an offset neo-brutalist border and expanding focus shadow.
 */
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn("flex", BRUTAL_FIELD_CLASSNAME, className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
