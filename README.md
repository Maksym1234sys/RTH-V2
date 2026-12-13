# RTH-V2 — Red Team Harness

Локальный Web UI для тестирования на безопасность: чат-интерфейс в стиле Codex / Claude Code,
строгий монохромный дизайн на CSS-токенах. На этом этапе — только стартовый экран и
композер, без вызовов моделей и без runtime-слоя.

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
```

Проверки:

```bash
npm run build      # tsc --noEmit + vite build
npm run typecheck  # только типы
```

## Что есть

- Пустой стартовый экран: приветствие и композер одним блоком по центру; после отправки
  композер уходит вниз, лента — сверху. Фраза приветствия выбирается случайно при каждой загрузке.
- Композер: `+` (выбор документов), `⋮` (заглушка без меню), textarea (Enter — отправить,
  Shift+Enter — новая строка), кнопка отправки.
- Отправка переводит экран в минимальную ленту: текст сообщения и имена прикреплённых файлов.
  Ответов модели нет.

## Структура

```
src/shell/     каркас окна (.app-shell / .main-pane / .chat-scroll)
src/chat/      стартовый экран, композер, лента, приветствия
src/shared/ui/ примитивы (button, textarea, prompt-input, message, icons)
src/styles/    tokens.css + base.css
docs/          UI-ASSETS.md (источники ассетов), UI-INVARIANTS.md, скриншоты
```

`src/runtime/` намеренно не создан: провайдеры моделей — следующий этап.

## Документация

- [docs/UI-ASSETS.md](docs/UI-ASSETS.md) — какие библиотечные компоненты взяты, откуда, что адаптировано.
- [docs/UI-INVARIANTS.md](docs/UI-INVARIANTS.md) — геометрия и токены.
- `docs/start-screen-1440x900.png`, `docs/typed-1440x900.png`, `docs/feed-1440x900.png` — скриншоты (Playwright, Chromium, 1440x900).
