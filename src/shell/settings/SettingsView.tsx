import { useState } from "react";
import { Button } from "../../shared/ui/button";
import { cx } from "../../shared/ui/cx";
import { ArrowLeftIcon } from "../../shared/ui/icons";
import { AppearancePanel } from "./AppearancePanel";
import { LanguagePanel } from "./LanguagePanel";
import { McpPanel } from "./McpPanel";
import { ProviderPanel } from "./ProviderPanel";
import { SkillsPanel } from "./SkillsPanel";
import { SubagentsPanel } from "./SubagentsPanel";
import { DEFAULT_SETTINGS, type SettingsPatch, type SettingsState } from "./state";
import "./settings.css";
import "./panels.css";

const TABS = [
  { id: "provider", label: "Provider" },
  { id: "mcp", label: "MCP" },
  { id: "skills", label: "Skills" },
  { id: "subagents", label: "Subagents" },
  { id: "appearance", label: "Appearance" },
  { id: "language", label: "Language" },
] as const;

type TabId = (typeof TABS)[number]["id"];

type SettingsViewProps = {
  onBack: () => void;
};

export function SettingsView({ onBack }: SettingsViewProps) {
  const [tab, setTab] = useState<TabId>("provider");
  const [settings, setSettings] = useState<SettingsState>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  const update = (patch: SettingsPatch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
    setSaved(false);
  };

  const panelProps = { settings, onChange: update };

  return (
    <div className="settings">
      <header className="settings__header">
        <div>
          <h1>Settings</h1>
          <p className="settings__subtitle">
            Providers, MCP, Skills, subagents, appearance, and language
          </p>
        </div>
        <Button variant="outline" className="btn--text" onClick={onBack}>
          <ArrowLeftIcon />
          <span>Back</span>
        </Button>
      </header>

      <div className="settings__body">
        <nav className="settings__nav" aria-label="Settings categories">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cx("settings__tab", tab === item.id && "is-active")}
              aria-current={tab === item.id ? "page" : undefined}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="settings__pane">
          <div className="settings__scroll">
            {tab === "provider" && <ProviderPanel {...panelProps} />}
            {tab === "mcp" && <McpPanel {...panelProps} />}
            {tab === "skills" && <SkillsPanel {...panelProps} />}
            {tab === "subagents" && <SubagentsPanel {...panelProps} />}
            {tab === "appearance" && <AppearancePanel {...panelProps} />}
            {tab === "language" && <LanguagePanel {...panelProps} />}
          </div>

          <footer className="settings__footer">
            <p className={cx("settings__status", saved && "is-saved")} role="status">
              {saved ? "Saved" : "Changes apply to new and active sessions"}
            </p>
            <div className="settings__actions">
              <Button variant="outline" className="btn--text">
                Test Connection
              </Button>
              <Button variant="primary" className="btn--text" onClick={() => setSaved(true)}>
                Save
              </Button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
