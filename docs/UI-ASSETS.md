# UI assets

Стартовый экран собран на реальных исходниках открытых библиотек: исходник получен из
репозитория/реестра, скопирован в `src/shared/ui`, лицензия и ссылка — в шапке файла.
Ничего «по мотивам» в качестве библиотечного кода не выдаётся.

## Что использовано

| Файл проекта | Источник | Версия / коммит | Лицензия | Что адаптировано |
| --- | --- | --- | --- | --- |
| `src/shared/ui/prompt-input.tsx` | prompt-kit, `components/prompt-kit/prompt-input.tsx` — https://github.com/ibelick/prompt-kit/blob/main/components/prompt-kit/prompt-input.tsx | `5a9496635c` (2026-09-28) | MIT | Tailwind-классы заменены на классы `.prompt-input*` в `ui.css`; убраны обёртка `TooltipProvider` и `PromptInputAction` (тултипы на стартовом экране не нужны); `cn` → локальный `cx`. Логика сохранена: авто-высота textarea (`maxHeight`), Enter — отправка, Shift+Enter — перенос, controlled `value`/`onValueChange`. Добавлена проверка `isComposing`, чтобы IME-ввод не отправлял сообщение. |
| `src/shared/ui/message.tsx` | ai-elements, `packages/elements/src/message.tsx` (`Message`, `MessageContent`) — https://github.com/vercel/ai-elements/blob/main/packages/elements/src/message.tsx | `6a8870c5b9` (2026-12-07) | MIT | Взяты только `Message` + `MessageContent` с маппингом `from` → класс `.message--user`; ветки/тулбар/Markdown (`streamdown`) не копировались — они тянут лишние зависимости. Стили переведены на токены. На `MessageContent` навешен `.message-bubble` из инвариантов проекта. |
| `src/shared/ui/button.tsx` | shadcn/ui Button — https://ui.shadcn.com/docs/components/button (реестр: `https://ui.shadcn.com/r/styles/new-york-v4/button.json`) | реестр от `c666d3cf93` (2026-12-07) | MIT | `cva` и Radix `Slot` (`asChild`) убраны — не нужны без Tailwind; варианты сведены к `primary`/`ghost`, размеры — `icon`/`sm`; стили в `.btn*`. |
| `src/shared/ui/textarea.tsx` | shadcn/ui Textarea — https://ui.shadcn.com/docs/components/textarea (реестр: `https://ui.shadcn.com/r/styles/new-york-v4/textarea.json`) | реестр от `c666d3cf93` (2026-12-07) | MIT | Tailwind-классы → класс `.textarea`; `field-sizing-content` не используется, высоту считает `PromptInputTextarea`. |
| `src/shared/ui/icons.tsx` | lucide, `icons/plus.svg`, `icons/arrow-up.svg`, `icons/ellipsis-vertical.svg`, `icons/paperclip.svg` — https://github.com/lucide-icons/lucide | `bc3f40176b` (2026-12-11) | ISC | Геометрия (`path`/`circle`, `viewBox`, `stroke-width`) перенесена дословно в React-компоненты; подключение пакета `lucide-react` не потребовалось (минимум зависимостей). |

## Проверка доступности пакетов

- `prompt-kit` в npm **не публикуется** (`registry.npmjs.org/prompt-kit` → 404): prompt-kit — это
  copy-paste реестр, поэтому исходник скопирован.
- `ai-elements` в npm — это CLI реестра (`dist-tags.latest = 1.9.1`, репозиторий
  `vercel/ai-elements`, каталог `packages/cli`), а не сами компоненты; компоненты раздаются
  реестром, поэтому исходник скопирован.
- `@assistant-ui/react` (0.15.40) и `@copilotkit/react-core` (1.92.1) публикуются, но не
  используются: это рантаймы со своим состоянием чата/провайдерами, а на этом этапе запрещено
  создавать runtime-слой. Их примитивы не понадобились.

## Написано с нуля (и почему)

| Файл | Причина |
| --- | --- |
| `src/chat/ChatView.tsx` | Локальное состояние экрана (пусто → лента), отправка без вызова моделей. Готового ассета под это нет, а runtime-слой запрещён на этом этапе. |
| `src/chat/Composer.tsx` | Склейка `PromptInput` + кнопок `+`/`⋮` + отправки под геометрию стартового экрана; выбор файлов — нативный `<input type="file">`, без библиотек. |
| `src/chat/greetings.ts`, `src/chat/StartScreen.tsx` | Динамическое приветствие (пул фраз + выбор по времени суток и случайно) — требование задачи, аналогов в ассетах нет. |
| `src/shell/Shell.tsx`, стили | Каркас `.app-shell` / `.main-pane` / `.chat-scroll` задан инвариантами проекта. |
| `src/shared/ui/ui.css`, `src/chat/chat.css`, `src/styles/*.css` | Плоские стили на токенах вместо Tailwind (правило минимума зависимостей). |

## Палитра и композиция

Новых ассетов на этом шаге не добавлено: изменены только стили и раскладка.
Общие классы `.prompt-input*`, `.message*`, `.btn*` остались адаптацией тех же исходников,
но переведены на монохромные токены (`#0a0a0a … #fafafa`), хроматический акцент убран
целиком. На пустом экране приветствие и композер центрируются внутри `.chat-scroll`
(раскладка — `.start-screen`), после отправки композер возвращается в `footer.composer-dock`.

## Заглушка

Кнопка `⋮` (`aria-label="Дополнительные действия"`) — намеренная заглушка: нет меню, нет
обработчика, нет побочных эффектов. Все состояния (`default`/`hover`/`active`/`focus-visible`/
`disabled`) обеспечиваются классом `.btn` и остаются рабочими, поскольку кнопка не `disabled`.
В монохроме оба состояния — нейтральные (`--surface-hover` / `--surface-active`).
