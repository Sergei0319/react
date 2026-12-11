import { useQuery } from '@tanstack/react-query';
import { fetchPosts, truncateBody } from '../api/posts';

export default function PostList({ limit }) {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  if (isPending) {
    return <p className="posts__status">Загрузка постов…</p>;
  }

  if (isError) {
    return (
      <div className="posts__status posts__status--error">
        <p>{error.message}</p>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  const postsToShow = limit === null ? data : data.slice(0, limit);

  return (
    <ul className="posts__list">
      {postsToShow.map((post) => (
        <li key={post.id} className="posts__item">
          <h2 className="posts__title">{post.title}</h2>
          <p className="posts__body">{truncateBody(post.body)}</p>
        </li>
      ))}
    </ul>
  );
}