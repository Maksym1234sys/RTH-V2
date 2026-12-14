import { Switch } from "../../shared/ui/switch";
import { Button } from "../../shared/ui/button";
import type { SettingsPatch, SettingsState } from "./state";

const SERVERS = [
  { id: "http-probe", tag: "stdio", command: "uvx rth-http-probe --timeout 15" },
  { id: "filesystem", tag: "stdio", command: "npx @modelcontextprotocol/server-filesystem /workspace" },
  { id: "nuclei-runner", tag: "disabled", command: "docker run --rm projectdiscovery/nuclei-mcp" },
];

type McpPanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;
};

export function McpPanel({ settings, onChange }: McpPanelProps) {
  return (
    <div className="settings-panel">
      <div className="settings-panel__head">
        <h2>MCP Servers</h2>
        {/* Stub: no handler on purpose. */}
        <Button variant="outline" className="btn--text">
          Add MCP
        </Button>
      </div>

      <div className="settings-list">
        {SERVERS.map((server) => (
          <div className="settings-list__row" key={server.id}>
            <div className="settings-list__text">
              <p className="settings-num settings-list__title">
                {server.id}
                <span className="settings-list__tag">{server.tag}</span>
              </p>
              <p className="settings-num settings-list__hint">{server.command}</p>
            </div>
            <Switch
              label={server.id}
              checked={settings.mcp[server.id]}
              onCheckedChange={(checked) => onChange({ mcp: { ...settings.mcp, [server.id]: checked } })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
