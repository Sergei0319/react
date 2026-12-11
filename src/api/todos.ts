const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10';

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

/** Локальные задачи: JSONPlaceholder не сохраняет POST после перезагрузки. */
const localTodos: Todo[] = [];

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch(TODOS_URL);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить задачи: ${response.status}`);
  }

  const remote = (await response.json()) as Todo[];
  return [...remote, ...localTodos];
}

export async function createTodo(title: string): Promise<Todo> {
  const trimmed = title.trim();
  if (!trimmed) {
    throw new Error('Текст задачи не может быть пустым');
  }

  await new Promise((resolve) => window.setTimeout(resolve, 600));

  const newTodo: Todo = {
    id: Date.now(),
    userId: 1,
    title: trimmed,
    completed: false,
  };

  localTodos.push(newTodo);
  return newTodo;
}