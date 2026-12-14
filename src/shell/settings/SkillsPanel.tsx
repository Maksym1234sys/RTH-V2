import { Switch } from "../../shared/ui/switch";
import { Button } from "../../shared/ui/button";
import type { SettingsPatch, SettingsState } from "./state";

const SKILLS = [
  { id: "jwt-audit", description: "Checks for alg=none, kid injection, and JWKS key leaks." },
  { id: "ssrf-scanner", description: "Detects SSRF in webhooks, proxies, and URL handlers." },
  {
    id: "k8s-rbac-review",
    description: "Audits ServiceAccount permissions and cluster privilege escalation.",
  },
];

type SkillsPanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;
};

export function SkillsPanel({ settings, onChange }: SkillsPanelProps) {
  return (
    <div className="settings-panel">
      <div className="settings-panel__head">
        <h2>Skills</h2>
        {/* Stub: no handler on purpose. */}
        <Button variant="outline" className="btn--text">
          Import SKILL.md
        </Button>
      </div>

      <div className="settings-list">
        {SKILLS.map((skill) => (
          <div className="settings-list__row" key={skill.id}>
            <div className="settings-list__text">
              <p className="settings-num settings-list__title">{skill.id}</p>
              <p className="settings-list__hint">{skill.description}</p>
            </div>
            <Switch
              label={skill.id}
              checked={settings.skills[skill.id]}
              onCheckedChange={(checked) =>
                onChange({ skills: { ...settings.skills, [skill.id]: checked } })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
