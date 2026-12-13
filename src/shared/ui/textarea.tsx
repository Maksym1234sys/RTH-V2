/**
 * Adapted from shadcn/ui Textarea (https://ui.shadcn.com/docs/components/textarea, MIT).
 * Changes: Tailwind classes replaced by the .textarea class; ring/border styling
 * lives in ui.css over project tokens.
 */
import type * as React from "react";
import { cx } from "./cx";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cx("textarea", className)} {...props} />;
}
