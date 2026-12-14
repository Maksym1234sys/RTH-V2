/** Field wrapper: label + control. Project primitive (no library equivalent needed). */
import type { ReactNode } from "react";
import { Label } from "./label";
import { cx } from "./cx";
import "./form.css";

type FieldProps = {
  label: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
};

export function Field({ label, htmlFor, children, className }: FieldProps) {
  return (
    <div className={cx("field", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
