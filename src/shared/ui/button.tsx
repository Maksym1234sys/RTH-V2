/**
 * Adapted from shadcn/ui Button (https://ui.shadcn.com/docs/components/button, MIT).
 * Changes: cva/Radix Slot removed (no Tailwind, no extra deps), variants reduced to
 * ghost/primary, styling moved to .btn/.btn--* classes over project tokens.
 */
import type * as React from "react";
import { cx } from "./cx";

export type ButtonProps = React.ComponentProps<"button"> & {
  variant?: "primary" | "ghost";
  size?: "icon" | "sm";
};

export function Button({
  className,
  variant = "ghost",
  size = "icon",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      data-variant={variant}
      className={cx("btn", `btn--${variant}`, `btn--${size}`, className)}
      {...props}
    />
  );
}
