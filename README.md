# Список задач (Zustand)

Приложение для управления задачами: состояние хранится в **Zustand store**.

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build`, предпросмотр: `npm run preview`.

## Функционал

- Добавление задачи по тексту
- Отметка задачи как выполненной (чекбокс)
- Удаление задачи

## Структура

- `src/store/todoStore.js` — store Zustand (`tasks`, `addTask`, `toggleTask`, `removeTask`)
- `src/App.jsx` — поле ввода, кнопка добавления, список с чекбоксами и удалением

## Другие ветки

- **`react`** — приложение с постами и React Query (JSONPlaceholder)