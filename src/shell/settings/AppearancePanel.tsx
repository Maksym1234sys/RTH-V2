import { Switch } from "../../shared/ui/switch";
import { Segmented } from "../../shared/ui/segmented";
import type { SettingsPatch, SettingsState } from "./state";

const THEMES = [
  { value: "minimal-dark", label: "Minimal Dark" },
  { value: "high-contrast", label: "High Contrast" },
  { value: "system", label: "System" },
];

type AppearancePanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;
};

export function AppearancePanel({ settings, onChange }: AppearancePanelProps) {
  return (
    <div className="settings-panel">
      <h2>Appearance</h2>

      <div className="field">
        <span className="label">Theme</span>
        <Segmented
          label="Theme"
          value={settings.theme}
          options={THEMES}
          onChange={(value) => onChange({ theme: value })}
        />
      </div>

      <div className="settings-row settings-section">
        <div>
          <p className="settings-row__title">Compact Chat Mode</p>
          <p className="settings-row__hint">Reduced spacing between blocks</p>
        </div>
        <Switch
          label="Compact Chat Mode"
          checked={settings.compactChat}
          onCheckedChange={(checked) => onChange({ compactChat: checked })}
        />
      </div>
    </div>
  );
}
