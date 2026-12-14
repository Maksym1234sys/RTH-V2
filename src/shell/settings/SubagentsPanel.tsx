import { Switch } from "../../shared/ui/switch";
import { Segmented } from "../../shared/ui/segmented";
import type { SettingsPatch, SettingsState } from "./state";

type SubagentsPanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;
};

export function SubagentsPanel({ settings, onChange }: SubagentsPanelProps) {
  return (
    <div className="settings-panel">
      <h2>Subagents</h2>

      <div className="settings-row">
        <div>
          <p className="settings-row__title">Isolated subagent execution</p>
          <p className="settings-row__hint">Run subtasks in a separate context</p>
        </div>
        <Switch
          label="Isolated subagent execution"
          checked={settings.subagentIsolation}
          onCheckedChange={(checked) => onChange({ subagentIsolation: checked })}
        />
      </div>

      <div className="settings-section settings-grid settings-grid--2">
        <div className="field">
          <span className="label">Max parallel subagents</span>
          <Segmented
            label="Max parallel subagents"
            value={settings.maxParallel}
            options={[
              { value: "1", label: "1" },
              { value: "2", label: "2" },
              { value: "4", label: "4" },
            ]}
            onChange={(value) => onChange({ maxParallel: value })}
          />
        </div>
        <div className="field">
          <span className="label">Subagent context limit</span>
          <Segmented
            label="Subagent context limit"
            value={settings.subagentContext}
            options={[
              { value: "16K", label: "16K" },
              { value: "32K", label: "32K" },
              { value: "64K", label: "64K" },
            ]}
            onChange={(value) => onChange({ subagentContext: value })}
          />
        </div>
      </div>
    </div>
  );
}
