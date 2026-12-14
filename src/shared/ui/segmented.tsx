/**
 * Adapted from shadcn/ui ToggleGroup (https://ui.shadcn.com/docs/components/toggle-group,
 * MIT). Registry: https://ui.shadcn.com/r/styles/new-york-v4/toggle-group.json +
 * toggle.json (new-york-v4). Used for the single-select segmented controls.
 * Changes: Radix ToggleGroup replaced by a role="group" of aria-pressed buttons; cva
 * variants replaced by .segmented/.segmented__item classes over project tokens.
 */
import { cx } from "./cx";
import "./form.css";

export type SegmentedOption = { value: string; label: string };

type SegmentedProps = {
  value: string;
  options: SegmentedOption[];
  onChange: (value: string) => void;
  label: string;
};

export function Segmented({ value, options, onChange, label }: SegmentedProps) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={cx("segmented__item", option.value === value && "is-active")}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
