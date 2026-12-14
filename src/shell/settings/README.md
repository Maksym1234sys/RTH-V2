# src/shell/settings — Settings screen

Six-tab settings screen rendered inside `.main-pane`. All state is local to the view; nothing is
persisted and no backend is called.

## Files

| File | Role |
| --- | --- |
| `SettingsView.tsx` | Header (title, subtitle, Back), category nav, panel switch, footer (status, Test Connection, Save). |
| `state.ts` | `SettingsState`, `DEFAULT_SETTINGS`, `SettingsPatch`, `PROVIDERS`, `DEFAULT_SYSTEM_PROMPT`. |
| `ProviderPanel.tsx` | Provider pills, Base URL / Default Model / API Key (show-hide), system prompt upload, 8 inference params, 2 toggles. |
| `McpPanel.tsx` | Three MCP servers with toggles; "Add MCP" is a stub. |
| `SkillsPanel.tsx` | Three skills with toggles; "Import SKILL.md" is a stub. |
| `SubagentsPanel.tsx` | Isolation toggle, max parallel (1/2/4), context limit (16K/32K/64K). |
| `AppearancePanel.tsx` | Theme segments (visual only), Compact Chat Mode toggle. |
| `LanguagePanel.tsx` | Interface language and AI response language segments (visual only). |
| `settings.css` | Screen chrome: header, category nav, pane, footer, status. |
| `panels.css` | Panel content: sections, grids/ranges, pills, list rows, input affix. |

## Contracts

```ts
type PanelProps = {
  settings: SettingsState;
  onChange: (patch: SettingsPatch) => void;   // shallow merge, clears the "Saved" flag
};
```

`SettingsView` owns `settings` (`useState(DEFAULT_SETTINGS)`), the active tab, and `saved`.
Panels are pure: they render `settings` and emit patches. Switching tabs never resets state.

## Behaviour and stubs

- Provider pill click copies `baseUrl` + `model` from `PROVIDERS` and marks the pill active.
- API Key starts empty (`placeholder "sk-..."`); the value lives in memory only, never in code
  or storage. The eye button flips `type` between `password` and `text` (`aria-pressed`).
- "Upload .md" reads the file text into the system prompt textarea and shows its name.
- Save sets the footer status to "Saved"; any further edit resets it. Test Connection, Add MCP,
  and Import SKILL.md have no handlers on purpose.
- Theme and Language segments only change the selected segment; no real theme or i18n switch.

## Invariants

- No hardcoded secrets; no `localStorage`; no network calls.
- Only monochrome tokens; new colours are forbidden.
- The settings scroll area is the only scrolling region (`.settings__scroll`), panels never
  stretch the frame.
