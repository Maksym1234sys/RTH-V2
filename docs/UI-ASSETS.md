# UI assets

Стартовый экран собран на реальных исходниках открытых библиотек: исходник получен из
репозитория/реестра, скопирован в `src/shared/ui`, лицензия и ссылка — в шапке файла.
Ничего «по мотивам» в качестве библиотечного кода не выдаётся.

## Что использовано

| Файл проекта | Источник | Версия / коммит | Лицензия | Что адаптировано |
| --- | --- | --- | --- | --- |
| `src/shared/ui/prompt-input.tsx` | prompt-kit, `components/prompt-kit/prompt-input.tsx` — https://github.com/ibelick/prompt-kit/blob/main/components/prompt-kit/prompt-input.tsx | `5a9496635c` (2026-09-28) | MIT | Tailwind-классы заменены на `.prompt-input*` в `prompt-input.css`; убраны `TooltipProvider` и `PromptInputAction`; `cn` → локальный `cx`. Логика сохранена: авто-высота (`maxHeight`), Enter — отправка, Shift+Enter — перенос, controlled `value`/`onValueChange`; добавлена проверка `isComposing`. |
| `src/shared/ui/message.tsx` | ai-elements, `packages/elements/src/message.tsx` (`Message`, `MessageContent`) — https://github.com/vercel/ai-elements/blob/main/packages/elements/src/message.tsx | `6a8870c5b9` (2026-12-07) | MIT | Только `Message` + `MessageContent` с маппингом `from`; ветки/тулбар/Markdown не копировались. Стили на токенах, на `MessageContent` — `.message-bubble` из инвариантов. |
| `src/shared/ui/button.tsx` | shadcn/ui Button — https://ui.shadcn.com/docs/components/button (реестр `new-york-v4/button.json`) | реестр от `c666d3cf93` (2026-12-07) | MIT | `cva` и Radix `Slot` убраны; варианты `ghost`/`outline`/`primary`; стили в `ui.css` (`.btn*`). |
| `src/shared/ui/textarea.tsx` | shadcn/ui Textarea — https://ui.shadcn.com/docs/components/textarea | реестр от `c666d3cf93` (2026-12-07) | MIT | Tailwind-классы → `.prompt-input__textarea`; высоту считает `PromptInputTextarea`. |
| `src/shared/ui/icons.tsx` | lucide, `icons/plus.svg`, `arrow-up.svg`, `chevron-down.svg`, `ellipsis-vertical.svg`, `paperclip.svg`, `panel-right.svg`, `settings.svg` — https://github.com/lucide-icons/lucide | `bc3f40176b` (2026-12-11) | ISC | Геометрия (`path`/`rect`/`circle`, `viewBox`, `stroke-width`) перенесена дословно в React-компоненты. Заменяет `material-symbols-outlined` из макета: `dock_to_right` → panel-right, `add` → plus (icon), `expand_more` → chevron-down, `arrow_upward` → arrow-up, `settings` → settings. Пакет `lucide-react` не подключался (минимум зависимостей). |

## Проверка доступности пакетов

- `prompt-kit` в npm **не публикуется** (`registry.npmjs.org/prompt-kit` → 404) — это
  copy-paste реестр, поэтому исходник скопирован.
- `ai-elements` в npm — CLI реестра (`dist-tags.latest = 1.9.1`, каталог `packages/cli`),
  а не компоненты; исходник скопирован.
- `@assistant-ui/react` (0.15.40) и `@copilotkit/react-core` (1.92.1) публикуются, но не
  используются: рантаймы чата/провайдеров, runtime-слой на этом этапе запрещён.

## Написано с нуля

| Файл | Причина |
| --- | --- |
| `src/shared/ui/dropdown.tsx` + `dropdown.css` | Селектор модели, режима и Think: триггер + listbox, закрытие по клику вне. Готового примитива под монохромные токены в перечисленных библиотеках нет; shadcn Select тянет Radix, поэтому написано на голом React (77 строк). |
| `src/shell/SessionRail.tsx` | Левый рейл сессий перенесён из HTML-макета владельца (структура, демо-данные, поведение шевронов) — это разметка проекта, не библиотечный ассет. |
| `src/shell/Shell.tsx` | Тоггл рейла, scrim, шапка с моделью, каркас `.app-shell`/`.main-pane`. |
| `src/chat/ChatView.tsx`, `Composer.tsx`, `StartScreen.tsx`, `greetings.ts` | Перенос hero и композера из макета: состояние черновика, режим/Think, отправка без вызова моделей. |
| `src/styles/*.css`, `src/chat/chat.css`, `src/shell/shell.css` | Плоские стили на токенах вместо Tailwind CDN. |

## Где отличается от макета владельца

- Палитра: убраны `crimson`/`crimson-glow`/`crimson-deep`, `severity-*`, `light-*`,
  `dark-*` — только нейтральная шкала серых.
- H1 — динамическое приветствие на русском вместо «What are we hacking today?».
- Кнопка `⋮` (её в макете нет): вставлена в левый кластер сразу после `+`, без меню и
  обработчика, визуально приглушена (`--text-faint`, hover → `--text-muted`).
- Placeholder композера — `--text-dim #888888` вместо `#555555` ради контраста ≥ 4.5:1.
- Шрифты: Sora/Inter не загружаются по сети, используются системные фолбэки из
  `--font-display`/`--font-sans`.
- Не перенесены: Material Symbols (заменены на lucide), Tailwind CDN, `min-h-[1024px]`
  демо-холст, `transition-specular/agent-breathe` и прочие анимационные токены макета.
