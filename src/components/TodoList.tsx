import { useQuery } from '@tanstack/react-query';
import { fetchTodos } from '../api/todos';

export function TodoList() {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  if (isPending) {
    return <p className="todo-status">Загрузка списка задач…</p>;
  }

  if (isError) {
    return (
      <div className="todo-status todo-status--error">
        <p>{error instanceof Error ? error.message : 'Ошибка загрузки'}</p>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {data.map((todo) => (
        <li key={todo.id} className="todo-list__item">
          <span className={todo.completed ? 'todo-list__title todo-list__title--done' : 'todo-list__title'}>
            {todo.title}
          </span>
          {todo.completed && <span className="todo-list__badge">выполнено</span>}
        </li>
      ))}
    </ul>
  );
}