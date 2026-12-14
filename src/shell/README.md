# src/shell — window frame and navigation

Owns the app frame, the session rail, the model header, and the Settings screen. It knows
nothing about providers or streaming; screens are rendered into `.main-pane`.

## Files

| File | Role |
| --- | --- |
| `Shell.tsx` | `.app-shell` frame: rail toggle, mobile scrim, `<aside id="session-rail">`, `.main-pane`. Renders the centered model dropdown only for `view === "chat"`. |
| `SessionRail.tsx` | Rail content: brand, "New session", workspace groups (chevron collapse), session buttons, footer "Settings". |
| `shell.css` | Frame, rail, toggle, scrim, top bar styles. |
| `settings/` | Settings screen, panels, state, local styles (see `settings/README.md`). |

## Contracts

```ts
type ShellProps = {
  view: "chat" | "settings";     // hides the model header on settings
  rail: ReactNode;               // rendered inside the aside
  railOpen: boolean;
  onToggleRail: () => void;
  model: string;
  onModelChange: (model: string) => void;
  children: ReactNode;           // active screen
};

type SessionRailProps = {
  activeSession: string | null;
  onSelect: (id: string, prompt: string) => void;
  onNewSession: () => void;
  settingsOpen: boolean;         // drives aria-current + active styling
  onOpenSettings: () => void;
};
```

Navigation is owned by `App`: `view: "chat" | "settings"`. There is no router library; the rail
stays mounted across both views and only `.main-pane` swaps content.

## Invariants

- `.app-shell` is `height: 100dvh; overflow: hidden`; scrolling happens inside `.chat-scroll`,
  `.rail__list`, and `.settings__scroll` only.
- The rail is `position: fixed`, 248px wide (`--rail-width`), translated off-canvas when closed.
  At `min-width: 768px` an open rail shifts the shell via `padding-left`; below that it is an
  overlay with the scrim.
- Model selector and Settings never render at the same time.
- Rail buttons keep `default` / `hover` / `active` / `focus-visible` states via `.btn` or their
  own classes; the active row is `--surface-hover` with `--text`.
