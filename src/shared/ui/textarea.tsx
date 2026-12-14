/**
 * Adapted from shadcn/ui Textarea (https://ui.shadcn.com/docs/components/textarea, MIT).
 * Changes: Tailwind classes replaced by the .textarea class; border/focus styling
 * lives in form.css over project tokens.
 */
import type * as React from "react";
import { cx } from "./cx";
import "./form.css";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cx("textarea", className)} {...props} />;
}
