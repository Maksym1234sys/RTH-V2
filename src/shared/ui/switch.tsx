/**
 * Adapted from shadcn/ui Switch (https://ui.shadcn.com/docs/components/switch, MIT).
 * Registry: https://ui.shadcn.com/r/styles/new-york-v4/switch.json (new-york-v4).
 * Changes: Radix Switch.Root/Thumb replaced by a plain button with aria-pressed and a
 * span thumb (no Radix dependency); transition classes moved to .switch over tokens.
 */
import { cx } from "./cx";
import "./form.css";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  id?: string;
  disabled?: boolean;
};

export function Switch({ checked, onCheckedChange, label, id, disabled }: SwitchProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-label={label}
      aria-pressed={checked}
      disabled={disabled}
      className={cx("switch", checked && "is-checked")}
      onClick={() => onCheckedChange(!checked)}
    >
      <span className="switch__thumb" />
    </button>
  );
}
