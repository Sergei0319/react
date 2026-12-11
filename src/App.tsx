import { useCallback, useState } from 'react';
import { AddTodo } from './components/AddTodo/AddTodo';
import { TodoList } from './components/TodoList/TodoList';
import type { Todo } from './types/todo';
import './App.css';

function App() {
  console.log('App');

  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = useCallback((text: string) => {
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text }]);
  }, []);

  return (
    <div className="app">
      <h1 className="app__title">Задачи и оптимизация рендера</h1>
      <p className="app__note">
        Состояние списка в <code>App</code>, форма не получает <code>todos</code>. При добавлении
        задачи в консоли снова появится только <strong>TodoList</strong> (и <strong>App</strong>),
        компонент <strong>AddTodo</strong> не перерисуется — React сравнит props через{' '}
        <code>React.memo</code> и пропустит лишний рендер.
      </p>

      <AddTodo onAdd={handleAddTodo} />
      <TodoList todos={todos} />
    </div>
  );
}

export default App;