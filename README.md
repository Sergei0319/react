# Список задач (React Query)

Todo list с загрузкой с JSONPlaceholder и добавлением через `useMutation`.

## Запуск

```bash
npm install
npm run dev
```

## Функционал

- `useQuery` — список задач
- `useMutation` + `invalidateQueries` — добавление и обновление кеша
- Состояния загрузки и ошибок (список и форма)

Новые задачи имитируют запись (`setTimeout`) и хранятся локально в API-слое, так как JSONPlaceholder не сохраняет POST.

## Структура

- `src/api/todos.ts`
- `src/components/TodoForm.tsx`, `TodoList.tsx`
- `src/App.tsx`