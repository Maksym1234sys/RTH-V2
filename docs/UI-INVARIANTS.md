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

## Токены (`src/styles/tokens.css`)

| Токен | Значение | Назначение |
| --- | --- | --- |
| `--bg` | `#0a0a0b` | фон окна |
| `--surface` | `#141417` | композер, бабл |
| `--surface-hover` / `--surface-active` | `#1b1b20` / `#202026` | hover / active плоских кнопок |
| `--border` / `--border-strong` | `#2a2a31` / `#3d3d46` | 1px границы, focus-within |
| `--text` / `--text-muted` / `--text-faint` | `#ededef` / `#8a8a94` / `#5f5f68` | текст, иконки, подсказки |
| `--accent` / `--accent-hover` / `--accent-active` | `#3f6df2` / `#5580ff` / `#2f5ad6` | кнопка отправки |
| `--accent-soft` | `#16203a` | фон сообщения пользователя |
| `--radius-sm/md/lg/pill` | `6/10/18/999px` | скругления |
| `--size-content` | `760px` | ширина ленты и композера |
| `--font-sans` / `--font-mono` | Inter/system + mono | текст / служебные подписи |

## Запреты

Нет `gradient`, `backdrop-filter`, `box-shadow`/`drop-shadow`, `text-shadow`, `filter`,
эмодзи в UI. Проверка: `grep -rnE "gradient|blur|box-shadow|drop-shadow|filter:|text-shadow" src`.

## Состояния

Каждый интерактивный элемент имеет `default`, `hover`, `active`, `focus-visible`, `disabled`:
`.btn` (в т.ч. `.btn--primary:disabled`), `.prompt-input:focus-within`,
`.prompt-input__textarea:focus-visible`, `.composer__file-remove`.
