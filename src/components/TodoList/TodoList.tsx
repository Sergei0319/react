import { memo } from 'react';
import type { Todo } from '../../types/todo';
import './TodoList.css';

interface TodoListProps {
  todos: Todo[];
}

function TodoListComponent({ todos }: TodoListProps) {
  console.log('TodoList');

  if (todos.length === 0) {
    return <p className="todo-list__empty">Список пуст — добавьте задачу.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-list__item">
          {todo.text}
        </li>
      ))}
    </ul>
  );
}

export const TodoList = memo(TodoListComponent);