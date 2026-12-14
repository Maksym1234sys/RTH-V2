import { useRef, useState, type ChangeEvent } from "react";
import { Field } from "../../shared/ui/field";
import { Input } from "../../shared/ui/input";
import { Switch } from "../../shared/ui/switch";
import { Textarea } from "../../shared/ui/textarea";
import { Button } from "../../shared/ui/button";
import { EyeIcon, EyeOffIcon, UploadIcon } from "../../shared/ui/icons";
import { cx } from "../../shared/ui/cx";
import { PROVIDERS, type SettingsPatch, type SettingsState } from "./state";

type PanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;
};

const PARAMS: { key: keyof SettingsState; label: string }[] = [
  { key: "contextLength", label: "Context Length" },
  { key: "maxTokens", label: "Max Tokens" },
  { key: "temperature", label: "Temperature" },
  { key: "topP", label: "Top P" },
  { key: "topK", label: "Top K" },
  { key: "minP", label: "Min P" },
  { key: "repeatPenalty", label: "Repeat Penalty" },
  { key: "seed", label: "Seed" },
];

export function ProviderPanel({ settings, onChange }: PanelProps) {
  const [keyVisible, setKeyVisible] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const pickProvider = (id: string) => {
    const preset = PROVIDERS.find((item) => item.id === id);
    if (!preset) return;
    onChange({ providerId: preset.id, baseUrl: preset.baseUrl, model: preset.model });
  };

  const readPrompt = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onChange({ systemPrompt: await file.text(), systemPromptFile: file.name });
    event.target.value = "";
  };

  return (
    <div className="settings-panel">
      <div className="settings-panel__head">
        <h2>Active Provider</h2>
        <span className="settings-num settings-panel__meta">Connected</span>
      </div>

      <div className="pill-row">
        {PROVIDERS.map((provider) => (
          <button
            key={provider.id}
            type="button"
            className={cx("pill", provider.id === settings.providerId && "is-active")}
            aria-pressed={provider.id === settings.providerId}
            onClick={() => pickProvider(provider.id)}
          >
            {provider.label}
          </button>
        ))}
      </div>

      <div className="settings-grid settings-grid--3">
        <Field label="Base URL" htmlFor="provider-url">
          <Input
            id="provider-url"
            className="input--num"
            value={settings.baseUrl}
            onChange={(event) => onChange({ baseUrl: event.target.value })}
          />
        </Field>
        <Field label="Default Model" htmlFor="provider-model">
          <Input
            id="provider-model"
            className="input--num"
            value={settings.model}
            onChange={(event) => onChange({ model: event.target.value })}
          />
        </Field>
        <Field label="API Key" htmlFor="provider-key">
          <div className="input-affix">
            <Input
              id="provider-key"
              type={keyVisible ? "text" : "password"}
              className="input--bare input--num"
              placeholder="sk-..."
              value={settings.apiKey}
              onChange={(event) => onChange({ apiKey: event.target.value })}
            />
            <Button
              variant="ghost"
              className="input-affix__btn"
              aria-label={keyVisible ? "Hide API key" : "Show API key"}
              aria-pressed={keyVisible}
              onClick={() => setKeyVisible((prev) => !prev)}
            >
              {keyVisible ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
            </Button>
          </div>
        </Field>
      </div>

      <div className="settings-section">
        <div className="settings-panel__head">
          <span className="settings-panel__title">
            System Prompt
            <span className="settings-num settings-panel__file">{settings.systemPromptFile}</span>
          </span>
          <Button variant="outline" className="btn--text" onClick={() => fileRef.current?.click()}>
            <UploadIcon />
            <span>Upload .md</span>
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept=".md,.markdown,.txt"
            hidden
            onChange={readPrompt}
            aria-label="Upload system prompt"
          />
        </div>
        <Textarea
          className="textarea"
          rows={2}
          value={settings.systemPrompt}
          onChange={(event) => onChange({ systemPrompt: event.target.value })}
        />
      </div>

      <div className="settings-section">
        <span className="settings-panel__title">Inference Parameters</span>
        <div className="settings-grid settings-grid--4">
          {PARAMS.map((param) => (
            <Field key={param.key} label={param.label} htmlFor={`param-${param.key}`}>
              <Input
                id={`param-${param.key}`}
                className="input--num input--dense"
                value={String(settings[param.key])}
                onChange={(event) => onChange({ [param.key]: event.target.value })}
              />
            </Field>
          ))}
        </div>

        <div className="settings-grid settings-grid--2">
          <div className="settings-row">
            <div>
              <p className="settings-row__title">Preserve Thinking</p>
              <p className="settings-row__hint">Keep reasoning chain in context</p>
            </div>
            <Switch
              label="Preserve Thinking"
              checked={settings.preserveThinking}
              onCheckedChange={(checked) => onChange({ preserveThinking: checked })}
            />
          </div>
          <div className="settings-row">
            <div>
              <p className="settings-row__title">Flash Attention</p>
              <p className="settings-row__hint">Long-context acceleration</p>
            </div>
            <Switch
              label="Flash Attention"
              checked={settings.flashAttention}
              onCheckedChange={(checked) => onChange({ flashAttention: checked })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
