# RTH-V2 — Red Team Harness

Local web UI for security testing: a chat client in the spirit of Codex / Claude Code with a
strict monochrome design built on CSS tokens. This stage ships the shell only: session rail,
model selector, hero composer, a local message feed, and a Settings screen. No model providers
and no runtime yet.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
```

Checks:

```bash
npm run build      # tsc --noEmit + vite build
npm run typecheck  # types only
```

## What is here

- Session rail: toggle (`panel-right`), "New session", workspaces with chevrons and demo
  sessions, "Settings" in the footer (`aria-current="page"` while open); below 768px it is an
  overlay with a scrim, closed by default. Clicking a session fills its prompt into the
  composer and marks it active; "New session" clears the field.
- Model selector centered at the top: RTH-Core v2.4 / RTH-Reasoning Pro / RTH-Fast Recon /
  RTH-Local Airgap (demo data, no providers).
- Hero: dynamic greeting (6 phrases, `Math.random` at mount, no localStorage) and a composer
  with `+` (file attach), `⋮` (stub, no menu), mode Auto/Plan/Ask Only, Think Min/Mid/Max, and
  send (Enter sends, Shift+Enter inserts a newline).
- Empty state: hero centered; after sending, the feed sits on top and the composer docks at the
  bottom. There are no model replies.
- Settings: six tabs (Provider, MCP, Skills, Subagents, Appearance, Language) with working
  local state, password field kept empty in memory, and stubs where the reference says so.

## Structure

```
src/shell/           window frame, session rail, model header, Settings screen
  settings/          Settings view, panels, state, styles (see settings/README.md)
src/chat/            hero, composer, feed, greetings
src/shared/ui/       primitives: button, dropdown, input, label, switch, segmented, field,
                     textarea, prompt-input, message, icons
src/styles/          tokens.css + base.css
docs/                assets.md, UI-INVARIANTS.md, screenshots 1440x900
```

`src/providers/` is intentionally not created yet: provider adapters are the next stage.

## Documentation

- [docs/assets.md](docs/assets.md) — asset registry: source, integration point, edits.
- [docs/UI-INVARIANTS.md](docs/UI-INVARIANTS.md) — geometry, tokens, contrast.
- [src/shell/README.md](src/shell/README.md) and
  [src/shell/settings/README.md](src/shell/settings/README.md) — module maps and contracts.
- `docs/home-1440x900.png`, `docs/model-menu-1440x900.png`, `docs/typed-1440x900.png`,
  `docs/feed-1440x900.png`, `docs/settings-*.png` — Playwright screenshots at 1440x900.
