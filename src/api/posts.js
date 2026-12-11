const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPosts() {
  const response = await fetch(POSTS_URL);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить посты: ${response.status}`);
  }

  return response.json();
}

export function truncateBody(body, maxLength = 100) {
  if (body.length <= maxLength) {
    return body;
  }
  return `${body.slice(0, maxLength)}…`;
}