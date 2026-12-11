# React — список постов (React Query)

Загрузка и отображение постов с [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) через TanStack React Query.

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build`, предпросмотр: `npm run preview`.

## Функционал

- Загрузка данных через `useQuery`
- Заголовок и первые 100 символов тела каждого поста
- Состояния загрузки и ошибки (кнопка «Повторить»)
- Переключение: **первые 5 постов** или **все посты**

## Структура

- `src/api/posts.js` — запрос к API и обрезка текста
- `src/components/PostList.jsx` — список и обработка состояний запроса
- `src/App.jsx` — переключатель режима отображения