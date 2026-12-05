# Ultra Tracker Pro

> Рабочее название.

Local-first приложение для самосовершенствования. **Core Modules**: Gym, Diet, Mandala. **Supporting Modules**: Habits, Notes. Работает офлайн и без Account, на вебе, iOS и Android (Capacitor), на EN, ES и RU с первого дня.

Это переписанный с нуля Forge Vault: старый код служит только справочником.

## Быстрый старт

```sh
pnpm install
pnpm dev          # приложение на http://localhost:5173
```

## Требования

| Инструмент | Версия | Как поставить (Windows) |
|---|---|---|
| Node.js | `>=22.23.4` (см. `engines` в `package.json`) | [nvm-windows](https://github.com/coreybutler/nvm-windows): `nvm install 22` → `nvm use <версия>` |
| pnpm | `12.6.0` (см. `packageManager`) | `npm install -g pnpm@12.6.0` |
| Браузер для e2e | Chromium от Playwright | `pnpm --filter @utp/app exec playwright install chromium` |
| Git | любая свежая | — |

Только pnpm: npm и yarn для пакетов проекта не используем.

## Команды

Запускаются из корня репозитория.

| Команда | Что делает |
|---|---|
| `pnpm dev` | Dev-сервер приложения (Vite) |
| `pnpm build` | Сборка всех пакетов: приложение (`tsc -b` + Vite + PWA) и сайт (Astro) |
| `pnpm test` | Юнит-тесты (Vitest) во всех пакетах |
| `pnpm test:e2e` | Собирает приложение и прогоняет e2e (Playwright, профиль Pixel 7) |
| `pnpm --filter @utp/app lint` | ESLint приложения |
| `pnpm --filter @utp/site dev` | Dev-сервер публичного сайта |

## Структура

```
apps/
  app/        приложение: React + Vite + TS + Tailwind v3, i18next, PWA
  site/       публичный SEO-сайт (Astro)
packages/
  domain/     чистая бизнес-логика без React и хранилищ, пишется test-first
  ui/         дизайн-токены (Tailwind preset) и базовые компоненты
  i18n/       переводы EN/ES/RU, включая данные упражнений и программ
docs/
  PLAN.md     этапы разработки с критериями «готово, когда»
  adr/        архитектурные решения
.scratch/     спеки и тикеты (локальный issue tracker)
GLOSSARY.md   язык проекта
```

## Главные правила

Полная версия в [`CLAUDE.md`](./CLAUDE.md). Коротко:

- **Local-first.** IndexedDB (Dexie) основное хранилище, облако (Supabase EU) только цель синхронизации.
- **Data layer.** UI и stores работают только через интерфейсы репозиториев ([ADR 0003](./docs/adr/0003-supabase-behind-a-data-layer.md)).
- **Profile scoping.** Записи Gym и Diet несут Profile id; Mandala, Habits и Notes принадлежат Account ([ADR 0005](./docs/adr/0005-gym-and-diet-scoped-to-profile.md)).
- **Переводы.** Любой текст для пользователя хранится ключом в `packages/i18n`; сборка падает, если ключа нет хотя бы в одном языке.
- **Чистый домен.** Логика живёт в `packages/domain`, без импортов React и хранилищ.
- **Survivable state.** Active Workout сохраняется на каждом изменении, таймеры считаются от сохранённых меток времени ([ADR 0004](./docs/adr/0004-active-workout-persisted-on-every-change.md)).
- **Notes** покидают устройство только зашифрованными ([ADR 0001](./docs/adr/0001-end-to-end-encrypted-notes.md)).

## Как идёт работа

1. Текущий этап берётся из [`docs/PLAN.md`](./docs/PLAN.md); то, что в него не входит, уходит в раздел «Идеи на потом».
2. Тикеты лежат в `.scratch/<feature>/issues/` и выполняются по порядку (поле **Blocked by**). Формат описан в [`docs/agents/issue-tracker.md`](./docs/agents/issue-tracker.md).
3. Термины берутся из [`GLOSSARY.md`](./GLOSSARY.md); новый или размытый термин сначала добавляется туда.
4. Коммиты в формате conventional commits: `feat(app): ...`, `test(domain): ...`.

## Переменные окружения

Секреты хранятся в `.env` (в git не попадает). Переменные для фронтенда должны начинаться с `VITE_` и читаются через `import.meta.env`. Пока ни одна не нужна.

## Проблемы

**`pnpm` пишет, что `...\.tools\pnpm\12.6.0\...\pnpm` не является командой.** Глобальный pnpm старой версии попытался сам переключиться на 12.6.0, но нативный бинарник не скачался. Лечится так:

```powershell
npm install -g pnpm@12.6.0
Remove-Item -Recurse -Force "$env:LOCALAPPDATA\pnpm\.tools\pnpm\12.6.0*"
```

**`ERR_PNPM_UNSUPPORTED_ENGINE` / неверная версия Node.** Поставьте Node 22 не ниже 22.23.4 (`nvm install 22`, затем `nvm use <версия>`). После смены версии через nvm pnpm нужно поставить заново: глобальные пакеты привязаны к версии Node.
