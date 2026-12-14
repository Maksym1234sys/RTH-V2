import type { ReactNode } from "react";
import { Dropdown, type DropdownOption } from "../shared/ui/dropdown";
import { Button } from "../shared/ui/button";
import { PanelRightIcon } from "../shared/ui/icons";
import { cx } from "../shared/ui/cx";
import "./shell.css";

const MODELS: DropdownOption[] = [
  { value: "RTH-Core v2.4", label: "RTH-Core v2.4" },
  { value: "RTH-Reasoning Pro", label: "RTH-Reasoning Pro" },
  { value: "RTH-Fast Recon", label: "RTH-Fast Recon" },
  { value: "RTH-Local Airgap", label: "RTH-Local Airgap" },
];

type ShellProps = {
  view: "chat" | "settings";
  rail: ReactNode;
  railOpen: boolean;
  onToggleRail: () => void;
  model: string;
  onModelChange: (model: string) => void;
  children: ReactNode;
};

export function Shell({
  view,
  rail,
  railOpen,
  onToggleRail,
  model,
  onModelChange,
  children,
}: ShellProps) {
  return (
    <div className={cx("app-shell", railOpen && "is-rail-open")}>
      <Button
        className="rail-toggle"
        variant="ghost"
        aria-label="Toggle sessions sidebar"
        aria-controls="session-rail"
        aria-expanded={railOpen}
        onClick={onToggleRail}
      >
        <PanelRightIcon />
      </Button>

      {railOpen && <div className="rail-scrim" onClick={onToggleRail} />}

      <aside id="session-rail" className={cx("session-rail", railOpen && "is-open")} aria-label="Sessions">
        {rail}
      </aside>

      <main className="main-pane">
        {view === "chat" && (
          <header className="top-bar">
            <Dropdown
              ariaLabel="Select model"
              value={model}
              options={MODELS}
              onChange={onModelChange}
              variant="ghost"
              align="center"
            />
          </header>
        )}
        {children}
      </main>
    </div>
  );
}
