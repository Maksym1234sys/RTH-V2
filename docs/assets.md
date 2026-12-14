# UI assets

Every library component used here was taken as real source code (repository or registry),
copied into `src/shared/ui`, and adapted to the RTH token system. Each file carries its source
and licence in its header. Nothing written by hand is presented as a library asset.

## Used assets

| File | Asset | Source | Revision | Licence | Edits |
| --- | --- | --- | --- | --- | --- |
| `src/shared/ui/prompt-input.tsx` | prompt-kit `PromptInput`, `PromptInputTextarea`, `PromptInputActions` | https://github.com/ibelick/prompt-kit/blob/main/components/prompt-kit/prompt-input.tsx | `5a9496635c` (2026-09-28) | MIT | Tailwind -> `.prompt-input*` (`prompt-input.css`); `TooltipProvider`/`PromptInputAction` dropped; `cn` -> local `cx`. Logic kept: autosize (`maxHeight`), Enter submits, Shift+Enter newline, controlled `value`; added an `isComposing` guard for IME input. |
| `src/shared/ui/message.tsx` | ai-elements `Message`, `MessageContent` | https://github.com/vercel/ai-elements/blob/main/packages/elements/src/message.tsx | `6a8870c5b9` (2026-12-07) | MIT | Only `Message` + `MessageContent` with the `from` role mapping; branch/toolbar/Markdown parts not copied. Tokens only; `.message-bubble` applied from the invariants. |
| `src/shared/ui/button.tsx` | shadcn/ui `Button` | https://ui.shadcn.com/r/styles/new-york-v4/button.json | registry `c666d3cf93` (2026-12-07) | MIT | `cva` and Radix `Slot` removed (no Tailwind, no extra deps); variants `ghost`/`outline`/`primary`; classes `.btn*` in `ui.css`. |
| `src/shared/ui/input.tsx` | shadcn/ui `Input` | https://ui.shadcn.com/r/styles/new-york-v4/input.json | same registry snapshot | MIT | Tailwind -> `.input` in `form.css`; ring styling dropped, border-only focus. |
| `src/shared/ui/label.tsx` | shadcn/ui `Label` | https://ui.shadcn.com/r/styles/new-york-v4/label.json | same registry snapshot | MIT | Radix `Label.Root` replaced by a native `<label>`; `.label` class. |
| `src/shared/ui/switch.tsx` | shadcn/ui `Switch` | https://ui.shadcn.com/r/styles/new-york-v4/switch.json | same registry snapshot | MIT | Radix `Switch.Root`/`Thumb` replaced by a plain button with `role="switch"`, `aria-pressed`, and a span thumb; `.switch` classes in `form.css`. |
| `src/shared/ui/segmented.tsx` | shadcn/ui `ToggleGroup` (+ `toggle`) | https://ui.shadcn.com/r/styles/new-york-v4/toggle-group.json | same registry snapshot | MIT | Radix group replaced by a `role="group"` of `aria-pressed` buttons; `cva` variants replaced by `.segmented*`; single-select API (`value`/`onChange`). |
| `src/shared/ui/textarea.tsx` | shadcn/ui `Textarea` | https://ui.shadcn.com/r/styles/new-york-v4/textarea.json | same registry snapshot | MIT | Tailwind -> `.textarea` in `form.css`; height driven by `PromptInputTextarea` where used. |
| `src/shared/ui/icons.tsx` | lucide icons: `plus`, `arrow-up`, `arrow-left`, `chevron-down`, `ellipsis-vertical`, `paperclip`, `panel-right`, `settings`, `eye`, `eye-off`, `upload` | https://github.com/lucide-icons/lucide | `bc3f40176b` (2026-12-11) | ISC | SVG geometry copied verbatim into React components. Replaces `material-symbols-outlined` from the mockups: `dock_to_right` -> panel-right, `add` -> plus, `expand_more` -> chevron-down, `arrow_upward` -> arrow-up, `arrow_back` -> arrow-left, `visibility`/`visibility_off` -> eye/eye-off, `upload_file` -> upload, `settings` -> settings. `lucide-react` is not installed (minimal deps). |

## Package availability notes

- `prompt-kit` is not published on npm (`registry.npmjs.org/prompt-kit` -> 404); it is a
  copy-paste registry, so the source file was copied.
- `ai-elements` on npm is the registry CLI (`dist-tags.latest = 1.9.1`, `packages/cli`), not the
  components; the component source was copied.
- `@assistant-ui/react` (0.15.40) and `@copilotkit/react-core` (1.92.1) are published but unused:
  they are chat/provider runtimes and the runtime layer is out of scope for this stage.

## Written here (not library assets)

| File | Why |
| --- | --- |
| `src/shared/ui/dropdown.tsx` + `dropdown.css` | Model, mode, and Think selectors: trigger + listbox with outside-click close. shadcn `Select` would pull Radix, so a small React component was written instead. |
| `src/shared/ui/field.tsx` | Label + control wrapper used by the Settings panels; no asset equivalent worth importing. |
| `src/shell/SessionRail.tsx`, `Shell.tsx` | Rail and frame ported from the owner's HTML mockup (layout, demo data, chevron behaviour) — project markup, not a library asset. |
| `src/shell/settings/*` | Settings screen ported from the owner's HTML mockup: six panels, layout, local state. Panels use the shadcn primitives listed above. |
| `src/chat/*` | Hero, composer wiring, feed, greetings. |
| `src/styles/*.css`, `src/chat/chat.css`, `src/shell/*.css` | Flat styles over tokens instead of Tailwind CDN. |

## Deliberate deviations from the mockups

- Palette: mockups define `crimson`, `severity-*`, `light-*`, `dark-*`; only the neutral grey
  scale is used. No red accent, no severity colours.
- H1 is a dynamic English greeting instead of "What are we hacking today?".
- `⋮` does not exist in the mockup; it sits right after `+`, has no menu and no handler.
- Composer placeholder colour is `--text-dim` (`#888888`) instead of `#555555` for contrast.
- Settings nav uses text labels without Material icons; `#222222` from the mockup maps to
  `--border-subtle` (`#1f1f1f`) and `#404040` to `--border-active`.
- API Key is always empty (`placeholder "sk-..."`); the mockup's sample value is not copied.
- Test Connection, Add MCP, and Import SKILL.md are inert stubs.
- Not ported: Tailwind CDN and its config, Material Symbols, the `min-h-[1024px]` demo canvas,
  animation tokens (`specular-sweep`, `agent-breathe`, `ambient-drift`), and web fonts
  (system fallbacks only).
