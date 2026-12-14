# UI invariants (adopted in RTH-V2)

Source: the owner's project rules, section "UI invariants".
Implementation: `src/shell/shell.css`, `src/shell/settings/settings.css`, `src/chat/chat.css`,
`src/styles/tokens.css`.

## Geometry

```css
.app-shell { display: flex; height: 100dvh; overflow: hidden; }
.main-pane { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.chat-scroll { flex: 1; min-height: 0; overflow-y: auto; }
.message-bubble { min-width: 0; overflow-wrap: anywhere; }
.message-bubble pre { max-width: 100%; overflow-x: auto; }
```

Scrolling happens only inside `.chat-scroll`, `.rail__list`, and `.settings__scroll`.

Chat has two states:

- empty: `.chat-scroll__inner` (min-height 100%) -> `.start-screen` with
  `flex: 1; align-items: center; justify-content: center; gap: 28px` — greeting and composer
  centered as one block;
- filled: `.start-screen` is not rendered, the feed fills `.chat-scroll`, and the composer
  becomes `footer.composer-dock` at the bottom (its menus open upwards).

Settings replaces `.main-pane` content while the rail stays mounted: header, category nav
(vertical, horizontal scroll below 768px), scrolling pane, sticky footer.

## Palette (`src/styles/tokens.css`) — strict monochrome

Scale `#0a0a0a -> #fafafa`, no chromatic tokens.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0a0a0a` | window and rail background |
| `--surface` | `#111111` | composer, panels, inputs, menus |
| `--surface-raised` | `#141414` | hovered model trigger, hovered session |
| `--surface-hover` | `#161616` | active session, hovered rail buttons |
| `--surface-active` | `#1a1a1a` | active tab, active pill, user bubble, disabled send |
| `--surface-selected` | `#1f1f1f` | selected menu option |
| `--border-subtle` | `#1f1f1f` | rail border, section dividers (mockup `#222222`) |
| `--border` | `#262626` | inputs, pills, composer |
| `--border-active` | `#404040` | selected pill / segment (mockup `#404040`) |
| `--border-strong` | `#525252` | focus-within, focus border |
| `--text` | `#fafafa` | primary text, active items |
| `--text-muted` | `#a3a3a3` | selectors, secondary labels |
| `--text-dim` | `#888888` | placeholder, sessions, hints, labels |
| `--text-faint` | `#737373` | disabled only |
| `--accent` | `#fafafa` | send/Save button, focus ring, selection |
| `--accent-hover` / `--accent-active` | `#e5e5e5` / `#a3a3a3` | button hover / active |
| `--accent-text` | `#0a0a0a` | icon/text on the light button |
| `--radius-xs/sm/md/lg/xl` | `8/12/14/20/28px` | chips / inputs / buttons / menus / composer |
| `--rail-width` | `248px` | session rail width |
| `--size-content` | `640px` | hero and composer width |

Contrast (WCAG, on their own backgrounds): `--text` 18.1:1 on `--surface`; `--text-muted` 7.5:1;
`--text-dim` 5.3:1 on `--surface` and 4.9:1 on `--surface-active`; `--accent-text` on `--accent`
19:1. `--text-faint` (4.0:1) is used only for disabled controls.

## Prohibitions

No `gradient`, `backdrop-filter`, `box-shadow`/`drop-shadow`, `text-shadow`, `filter`, emoji,
crimson, or severity colours. Check:
`grep -rnE "gradient|blur|box-shadow|drop-shadow|filter:|text-shadow" src`.

## States

`default`/`hover`/`active`/`focus-visible`/`disabled` for `.btn` (ghost/outline/primary),
`.dropdown__trigger`, `.dropdown__option`, `.rail__dir`, `.rail__session`, `.settings__tab`,
`.pill`, `.segmented__item`, `.switch`, `.input`, `.textarea`, `.composer__file-remove`;
`:focus-within` for `.prompt-input` and `.input-affix`.
