import { ArticlePreview } from './components/ArticlePreview/ArticlePreview';
import type { ArticlePreviewProps } from './components/ArticlePreview/ArticlePreview';
import './App.css';

const articles: ArticlePreviewProps[] = [
  {
    title: 'Введение в TypeScript и типизацию пропсов',
    author: 'Анна Смирнова',
    commentsCount: 15,
    publishedAt: '08.12.2025',
  },
  {
    title: 'React 19: что нового в экосистеме',
    author: 'Иван Петров',
    commentsCount: 42,
    publishedAt: '21.11.2025',
  },
  {
    title: 'Как проектировать карточки контента',
    author: 'Marie Dupont',
    commentsCount: 1,
    publishedAt: '03.10.2025',
  },
];

function App() {
  return (
    <div className="app">
      <h1 className="app__heading">Статьи</h1>
      <div className="app__list">
        {articles.map((article) => (
          <ArticlePreview
            key={`${article.title}-${article.publishedAt}`}
            title={article.title}
            author={article.author}
            commentsCount={article.commentsCount}
            publishedAt={article.publishedAt}
          />
        ))}
      </div>
    </div>
  );
}

export default App;