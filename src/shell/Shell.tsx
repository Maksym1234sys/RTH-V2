import type { ReactNode } from "react";
import "./shell.css";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <main className="main-pane">{children}</main>
    </div>
  );
}
