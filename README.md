# TodoList и AddTodo (React.memo)

Два компонента: форма добавления и список. При новой задаче перерисовывается список, форма — нет.

## Запуск

```bash
npm install
npm run dev
```

Откройте консоль браузера и React Developer Tools (вкладка Components → «Highlight updates»).

## Оптимизация

- Список `todos` только в `App`; в `AddTodo` передаётся стабильный `onAdd` через `useCallback`
- `AddTodo` обёрнут в `React.memo` — при изменении `todos` props формы не меняются
- `TodoList` получает `todos` и обновляется при добавлении
- В каждом компоненте `console.log` с именем для отслеживания рендеров

В dev-режиме Strict Mode может вызывать двойной лог — это нормально.

## Структура

- `src/components/AddTodo/AddTodo.tsx`
- `src/components/TodoList/TodoList.tsx`
- `src/App.tsx`