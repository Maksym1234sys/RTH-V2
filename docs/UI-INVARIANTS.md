# UI invariants (принятые в RTH-V2)

Источник: правила владельца проекта, раздел «Железные правила интерфейса».
Реализация: `src/shell/shell.css`, `src/styles/tokens.css`, `src/shared/ui/ui.css`.

## Геометрия

```css
.app-shell { display: flex; height: 100dvh; overflow: hidden; }
.main-pane { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.chat-scroll { flex: 1; min-height: 0; overflow-y: auto; }
.message-bubble { min-width: 0; overflow-wrap: anywhere; }
.message-bubble pre { max-width: 100%; overflow-x: auto; }
```

Скролл — только в `.chat-scroll`. Длинный текст/ссылки/код не распирают окно:
`.message-content` получает `.message-bubble`.

Два состояния стартового экрана:

- пустой: `.chat-scroll__inner` (min-height 100%) содержит `.start-screen` с
  `flex: 1; align-items: center; justify-content: center` — приветствие и композер
  центрированы по вертикали и горизонтали внутри скролл-зоны;
- есть сообщения: `.start-screen` не рендерится, лента занимает `.chat-scroll`,
  композер — отдельный `footer.composer-dock` внизу `.main-pane`.

## Палитра (`src/styles/tokens.css`) — строгий монохром

Шкала: `#0a0a0a → #fafafa`, без хроматических оттенков.

| Токен | Значение | Назначение |
| --- | --- | --- |
| `--bg` | `#0a0a0a` | фон окна |
| `--surface` | `#111111` | композер, бабл |
| `--surface-hover` | `#1a1a1a` | hover плоских кнопок, бабл пользователя |
| `--surface-active` | `#333333` | нажатие, выделение |
| `--border` | `#333333` | границы 1px |
| `--border-strong` | `#666666` | focus-within, граница бабла пользователя |
| `--text` | `#fafafa` | основной текст |
| `--text-muted` | `#a3a3a3` | вторичный текст, иконки, placeholder, подсказки |
| `--accent` | `#fafafa` | кнопка отправки (белая), focus-ring |
| `--accent-hover` | `#e5e5e5` | hover кнопки отправки |
| `--accent-active` | `#a3a3a3` | нажатие кнопки отправки |
| `--accent-text` | `#0a0a0a` | текст/иконка на кнопке отправки |
| `--radius-sm/md/lg` | `6/10/18px` | скругления |
| `--size-content` | `760px` | ширина ленты и композера |
| `--font-sans` / `--font-mono` | Inter/system + mono | текст / служебные подписи |

Хроматических токенов нет. Акцент — только контраст: белая кнопка с чёрной стрелкой.
Локальных hex-цветов вне `tokens.css` нет (`grep -rn "#[0-9a-fA-F]\{3,8\}" src`).

Контраст на своих фонах: `--text` на `--surface` ≈ 18:1, `--text-muted` на `--surface` ≈ 7:1,
`--text-muted` на `--bg` ≈ 7.6:1, `--accent-text` на `--accent` ≈ 18:1 — вторичный текст
не ниже 4.5:1.

## Запреты

Нет `gradient`, `backdrop-filter`, `box-shadow`/`drop-shadow`, `text-shadow`, `filter`,
эмодзи в UI. Проверка: `grep -rnE "gradient|blur|box-shadow|drop-shadow|filter:|text-shadow" src`.

## Состояния

Каждый интерактивный элемент имеет `default`, `hover`, `active`, `focus-visible`, `disabled`:
`.btn` (в т.ч. `.btn--primary:disabled`), `.prompt-input:focus-within`,
`.prompt-input__textarea:focus-visible`, `.composer__file-remove`.
