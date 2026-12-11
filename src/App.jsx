import { useState } from 'react';
import { useTodoStore } from './store/todoStore';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const tasks = useTodoStore((state) => state.tasks);
  const addTask = useTodoStore((state) => state.addTask);
  const toggleTask = useTodoStore((state) => state.toggleTask);
  const removeTask = useTodoStore((state) => state.removeTask);

  const handleSubmit = (event) => {
    event.preventDefault();
    addTask(input);
    setInput('');
  };

  return (
    <div className="app">
      <h1 className="app__title">Список задач</h1>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          className="todo-form__input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Новая задача…"
          aria-label="Текст задачи"
        />
        <button className="todo-form__submit" type="submit">
          Добавить
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="todo-empty">Пока нет задач — добавьте первую.</p>
      ) : (
        <ul className="todo-list">
          {tasks.map((task) => (
            <li key={task.id} className="todo-list__item">
              <label className="todo-list__label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={task.completed ? 'todo-list__text todo-list__text--done' : 'todo-list__text'}>
                  {task.text}
                </span>
              </label>
              <button
                type="button"
                className="todo-list__delete"
                onClick={() => removeTask(task.id)}
                aria-label={`Удалить задачу: ${task.text}`}
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;