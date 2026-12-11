# Локализация (react-intl)

Демонстрация **en**, **ru** и **fr**: приветствие, время и валюта с учётом локали.

## Запуск

```bash
npm install
npm run dev
```

## Функционал

- `FormattedMessage` — локализованный заголовок-приветствие
- `FormattedTime` — часы и минуты для текущего времени
- `FormattedNumber` с `style="currency"`: USD (en), RUB (ru), EUR (fr)
- Кнопки переключения языка

## Структура

- `src/i18n/messages.js` — тексты и настройки локалей
- `src/App.jsx` — `IntlProvider` и UI

## Другие ветки в репозитории

- **`react`** — посты (React Query)
- **`todo`** — список задач (Zustand)