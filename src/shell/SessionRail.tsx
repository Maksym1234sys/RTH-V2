import { useState } from "react";
import { Button } from "../shared/ui/button";
import { ChevronDownIcon, PlusIcon, SettingsIcon } from "../shared/ui/icons";
import { cx } from "../shared/ui/cx";

type Session = { id: string; title: string; prompt: string };

const WORKSPACES: { dir: string; sessions: Session[] }[] = [
  {
    dir: "api.internal/",
    sessions: [{ id: "ssrf", title: "SSRF & JWT", prompt: "Audit api.internal for SSRF and broken JWT auth" }],
  },
  {
    dir: "k8s-prod/",
    sessions: [
      {
        id: "rbac",
        title: "RBAC map",
        prompt: "Map exposed services and Kubernetes RBAC misconfigurations",
      },
    ],
  },
  {
    dir: "oauth.acme.io/",
    sessions: [
      {
        id: "redirect",
        title: "Redirect PoC",
        prompt: "Build a PoC exploit chain for OAuth redirect bypass",
      },
    ],
  },
  {
    dir: "auth-edge/",
    sessions: [
      {
        id: "priv-esc",
        title: "Priv-esc trace",
        prompt: "Analyze this stack trace and pinpoint privilege escalation paths",
      },
    ],
  },
  {
    dir: "payments-v2/",
    sessions: [
      {
        id: "idor",
        title: "IDOR sweep",
        prompt: "Test payments-v2 endpoints for IDOR and rate-limit bypass",
      },
    ],
  },
];

type SessionRailProps = {
  activeSession: string | null;
  onSelect: (id: string, prompt: string) => void;
  onNewSession: () => void;
  settingsOpen: boolean;
  onOpenSettings: () => void;
};

export function SessionRail({
  activeSession,
  onSelect,
  onNewSession,
  settingsOpen,
  onOpenSettings,
}: SessionRailProps) {
  const [collapsed, setCollapsed] = useState<string[]>([]);

  const toggleDir = (dir: string) =>
    setCollapsed((prev) => (prev.includes(dir) ? prev.filter((item) => item !== dir) : [...prev, dir]));

  return (
    <div className="rail">
      <div className="rail__brand">
        <span className="rail__logo">RTH</span>
      </div>

      <div className="rail__new">
        <Button variant="outline" className="rail__new-btn" onClick={onNewSession}>
          <PlusIcon size={16} />
          <span>New session</span>
        </Button>
      </div>

      <div className="rail__list">
        <p className="rail__label">Workspaces</p>

        {WORKSPACES.map(({ dir, sessions }) => {
          const isCollapsed = collapsed.includes(dir);
          return (
            <div className="rail__group" key={dir}>
              <button
                type="button"
                className="rail__dir"
                aria-expanded={!isCollapsed}
                onClick={() => toggleDir(dir)}
              >
                <span className="rail__dir-name">{dir}</span>
                <span className={cx("rail__chevron", isCollapsed && "is-collapsed")}>
                  <ChevronDownIcon />
                </span>
              </button>

              {!isCollapsed && (
                <div className="rail__sessions">
                  {sessions.map((session) => (
                    <button
                      key={session.id}
                      type="button"
                      className={cx("rail__session", activeSession === session.id && "is-active")}
                      onClick={() => onSelect(session.id, session.prompt)}
                    >
                      {session.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rail__footer">
        <Button
          variant="ghost"
          className={cx("rail__settings", settingsOpen && "is-active")}
          aria-current={settingsOpen ? "page" : undefined}
          onClick={onOpenSettings}
        >
          <SettingsIcon />
          <span>Settings</span>
        </Button>
      </div>
    </div>
  );
}
