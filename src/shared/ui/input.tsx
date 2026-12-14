/**
 * Adapted from shadcn/ui Input (https://ui.shadcn.com/docs/components/input, MIT).
 * Registry: https://ui.shadcn.com/r/styles/new-york-v4/input.json (new-york-v4).
 * Changes: Tailwind classes replaced by .input over project tokens, ring styling dropped.
 */
import type * as React from "react";
import { cx } from "./cx";
import "./form.css";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cx("input", className)} {...props} />;
}
