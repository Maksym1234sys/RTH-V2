/**
 * Adapted from shadcn/ui Label (https://ui.shadcn.com/docs/components/label, MIT).
 * Registry: https://ui.shadcn.com/r/styles/new-york-v4/label.json (new-york-v4).
 * Changes: Radix Label primitive replaced by a native <label>; styling moved to .label.
 */
import type * as React from "react";
import { cx } from "./cx";
import "./form.css";

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="label" className={cx("label", className)} {...props} />;
}
