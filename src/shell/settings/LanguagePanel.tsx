import { Segmented } from "../../shared/ui/segmented";
import type { SettingsPatch, SettingsState } from "./state";

type LanguagePanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;
};

export function LanguagePanel({ settings, onChange }: LanguagePanelProps) {
  return (
    <div className="settings-panel">
      <h2>Language</h2>

      <div className="field">
        <span className="label">Interface Language</span>
        <Segmented
          label="Interface Language"
          value={settings.interfaceLanguage}
          options={[
            { value: "ru", label: "Russian" },
            { value: "en", label: "English" },
          ]}
          onChange={(value) => onChange({ interfaceLanguage: value })}
        />
      </div>

      <div className="field settings-section">
        <span className="label">AI Response Language</span>
        <Segmented
          label="AI Response Language"
          value={settings.responseLanguage}
          options={[
            { value: "match", label: "Match Prompt" },
            { value: "ru", label: "Russian" },
            { value: "en", label: "English" },
          ]}
          onChange={(value) => onChange({ responseLanguage: value })}
        />
      </div>
    </div>
  );
}
