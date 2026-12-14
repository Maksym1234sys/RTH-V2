import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "./icons";
import { cx } from "./cx";
import "./dropdown.css";

export type DropdownOption = { value: string; label: string };

type DropdownProps = {
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  prefix?: string;
  variant?: "ghost" | "control";
  align?: "start" | "center";
};

export function Dropdown({
  value,
  options,
  onChange,
  ariaLabel,
  prefix,
  variant = "control",
  align = "start",
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <div className="dropdown" ref={rootRef}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={cx("dropdown__trigger", `dropdown__trigger--${variant}`)}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>
          {prefix}
          <strong>{current.label}</strong>
        </span>
        <ChevronDownIcon />
      </button>

      {open && (
        <div role="listbox" aria-label={ariaLabel} className={cx("dropdown__menu", `dropdown__menu--${align}`)}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={cx("dropdown__option", option.value === value && "is-selected")}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
