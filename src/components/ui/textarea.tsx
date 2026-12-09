import * as React from "react";
import { cn } from "@/lib/utils";
import { BRUTAL_FIELD_CLASSNAME } from "@/components/ui/input";

/**
 * Accessible multi-line textarea styled consistently with Input.
 */
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn("flex min-h-[104px]", BRUTAL_FIELD_CLASSNAME, className)}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
