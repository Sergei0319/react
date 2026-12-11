# ArticlePreview (TypeScript)

Компонент краткой карточки статьи с типизированными пропсами.

## Запуск

```bash
npm install
npm run dev
```

## Задача

Интерфейс `ArticlePreviewProps`:

- `title: string`
- `author: string`
- `commentsCount: number`
- `publishedAt: string` (формат DD.MM.YYYY)

В карточке: заголовок, автор, число комментариев, дата публикации. В `App.tsx` — несколько экземпляров с разными данными.

## Структура

- `src/components/ArticlePreview/ArticlePreview.tsx`
- `src/App.tsx`