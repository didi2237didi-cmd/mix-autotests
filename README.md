# Mixit Autotests

## Стек
- Playwright
- TypeScript
- Dotenv

## Структура
- `pages/` — Page Object Model
- `tests/auth/` — авторизация и сценарии аккаунта
- `tests/smoke/` — смоук
- `tests/fixtures/` — кастомные фикстуры
- `utils/` — общие хелперы

## Первый запуск
1. Установить зависимости:
   `npm install`

2. Создать `.env`:
   `BASE_URL=https://mixit.ru`

3. Создать auth state:
   `npm run test:setup`

4. Запустить auth тест:
   `npm run test:auth`

## Как добавлять новый тест
1. Создать/переиспользовать Page Object в `pages/`
2. Подключить страницу через `tests/fixtures/test.ts` при необходимости
3. Создать новый `*.spec.ts` в нужной папке
4. Использовать шаблон:
   - Arrange: открыть страницу
   - Act: выполнить действие
   - Assert: проверить результат

## Правила
- Локаторы храним в Page Object
- Тесты не содержат сырой UI-логики, если её можно вынести в Page Object
- Auth state не коммитим
- Новые сценарии именуем по шаблону `feature-action.spec.ts`