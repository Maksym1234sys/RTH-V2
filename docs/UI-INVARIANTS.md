# UI invariants (принятые в RTH-V2)

Источник: правила владельца проекта, раздел «Железные правила интерфейса».
Реализация: `src/shell/shell.css`, `src/chat/chat.css`, `src/styles/tokens.css`.

## Геометрия

```css
.app-shell { display: flex; height: 100dvh; overflow: hidden; }
.main-pane { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.chat-scroll { flex: 1; min-height: 0; overflow-y: auto; }
.message-bubble { min-width: 0; overflow-wrap: anywhere; }
.message-bubble pre { max-width: 100%; overflow-x: auto; }
```

Скролл — только в `.chat-scroll` и `.rail__list`. Длинный текст не распирает окно:
`.message-content` получает `.message-bubble`.

Два состояния:

- пусто: `.chat-scroll__inner` (min-height 100%) → `.start-screen` с
  `flex: 1; align-items: center; justify-content: center; gap: 28px` — приветствие и
  композер одним блоком по центру скролл-зоны;
- есть сообщения: `.start-screen` не рендерится, лента занимает `.chat-scroll`,
  композер — `footer.composer-dock` внизу `.main-pane`; меню композера в доке
  раскрываются вверх (`.composer-dock .dropdown__menu`).

Рейл: `position: fixed` шириной `--rail-width: 248px`, `transform: translateX(-100%)`,
`.is-open` → `translateX(0)`; на `min-width: 768px` открытый рейл сдвигает `.app-shell`
через `padding-left`. На `< 768px` — оверлей + `.rail-scrim`, по умолчанию закрыт.

## Палитра (`src/styles/tokens.css`) — строгий монохром

Шкала `#0a0a0a → #fafafa`, хроматических токенов нет.

| Токен | Значение | Назначение |
| --- | --- | --- |
| `--bg` | `#0a0a0a` | фон окна, рейл |
| `--surface` | `#111111` | панель композера, меню, чипы |
| `--surface-raised` | `#141414` | hover кнопки модели, hover сессии |
| `--surface-hover` | `#161616` | активная сессия, hover rail-кнопок |
| `--surface-active` | `#1a1a1a` | hover контролов, бабл пользователя, disabled send |
| `--surface-selected` | `#1f1f1f` | выбранный пункт меню |
| `--border-subtle` | `#1f1f1f` | граница рейла, разделитель футера |
| `--border` | `#262626` | границы композера и контролов |
| `--border-strong` | `#525252` | `:focus-within` композера |
| `--text` | `#fafafa` | основной текст, активный элемент |
| `--text-muted` | `#a3a3a3` | триггеры селекторов, метаданные |
| `--text-dim` | `#888888` | placeholder, названия воркспейсов, сессии, иконки |
| `--text-faint` | `#737373` | только disabled (кнопка отправки, заглушка ⋮) |
| `--accent` | `#fafafa` | кнопка отправки (белая), focus-ring, выделение |
| `--accent-hover` / `--accent-active` | `#e5e5e5` / `#a3a3a3` | hover / active отправки |
| `--accent-text` | `#0a0a0a` | иконка на кнопке отправки |
| `--radius-xs/sm/md/lg/xl` | `8/12/14/20/28px` | чипы / пункты меню / кнопки / меню / композер |
| `--rail-width` | `248px` | ширина рейла сессий |
| `--size-content` | `640px` | ширина hero и композера |
| `--font-sans` / `--font-display` / `--font-mono` | system-стек | текст / h1 / служебные подписи |

Контраст (WCAG, на своих фонах): `--text` 18.1:1 на `--surface`; `--text-muted` 7.5:1;
`--text-dim` 5.3:1 на `--surface` и 4.9:1 на `--surface-active`; `--accent-text` на
`--accent` 19:1. `--text-faint` (4.0:1) используется только в `disabled`, где контраст
не требуется.

## Запреты

Нет `gradient`, `backdrop-filter`, `box-shadow`/`drop-shadow`, `text-shadow`, `filter`,
эмодзи, crimson и severity-цветов. Проверка:
`grep -rnE "gradient|blur|box-shadow|drop-shadow|filter:|text-shadow" src`.

## Состояния

`default`/`hover`/`active`/`focus-visible`/`disabled` у `.btn` (ghost/outline/primary),
`.dropdown__trigger`, `.dropdown__option`, `.rail__dir`, `.rail__session`,
`.composer__file-remove`; `:focus-within` — у `.prompt-input`.
