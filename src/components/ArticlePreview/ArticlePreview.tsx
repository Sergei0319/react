import './ArticlePreview.css';

export interface ArticlePreviewProps {
  title: string;
  author: string;
  commentsCount: number;
  publishedAt: string;
}

export function ArticlePreview({
  title,
  author,
  commentsCount,
  publishedAt,
}: ArticlePreviewProps) {
  return (
    <article className="article-preview">
      <h2 className="article-preview__title">{title}</h2>
      <p className="article-preview__meta">
        <span className="article-preview__author">{author}</span>
      </p>
      <p className="article-preview__comments">
        {commentsCount} {commentsCount === 1 ? 'комментарий' : 'комментариев'}
      </p>
      <p className="article-preview__date">{publishedAt}</p>
    </article>
  );
}