# RTH-V2 — Red Team Harness

Локальный Web UI для тестирования на безопасность: чат-интерфейс в стиле Codex / Claude Code,
строгий монохромный дизайн на CSS-токенах. На этом этапе — только оболочка: рейл сессий,
выбор модели, hero с композером и локальная лента отправленных сообщений. Провайдеров и
runtime нет.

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

- Левый рейл сессий: тоггл (`panel-right`), «New session», воркспейсы с шевронами и
  демо-сессиями, «Settings»; на `< 768px` — оверлей со scrim, по умолчанию закрыт.
  Клик по сессии подставляет её промпт в композер и делает её активной, «New session»
  очищает поле.
- Селектор модели сверху по центру: RTH-Core v2.4 / RTH-Reasoning Pro / RTH-Fast Recon /
  RTH-Local Airgap (демо-данные, без провайдеров).
- Hero: динамическое приветствие (6 фраз, `Math.random` при монтировании, без localStorage)
  и композер — textarea, `+` (вложение файлов), `⋮` (заглушка), режим Auto/Plan/Ask Only,
  Think Min/Mid/Max, отправка (Enter, Shift+Enter — перенос).
- Пустой экран: hero по центру; после отправки — лента сверху, композер внизу. Ответов
  модели нет.

## Структура

```
src/shell/       каркас окна, рейл сессий, шапка с моделью
src/chat/        стартовый экран, композер, лента, приветствия
src/shared/ui/   примитивы: button, dropdown, textarea, prompt-input, message, icons
src/styles/      tokens.css + base.css
docs/            UI-ASSETS.md, UI-INVARIANTS.md, скриншоты 1440x900
```

`src/runtime/` намеренно не создан: провайдеры моделей — следующий этап.

## Документация

- [docs/UI-ASSETS.md](docs/UI-ASSETS.md) — источники ассетов, что адаптировано, что написано с нуля.
- [docs/UI-INVARIANTS.md](docs/UI-INVARIANTS.md) — геометрия, токены, контраст.
- `docs/home-1440x900.png`, `docs/model-menu-1440x900.png`, `docs/typed-1440x900.png`,
  `docs/feed-1440x900.png`, `docs/feed-mode-menu-1440x900.png` — скриншоты (Playwright, 1440×900).
