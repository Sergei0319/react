import { memo, useState, type FormEvent } from 'react';
import './AddTodo.css';

interface AddTodoProps {
  onAdd: (text: string) => void;
}

function AddTodoComponent({ onAdd }: AddTodoProps) {
  console.log('AddTodo');

  const [text, setText] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) {
      return;
    }
    onAdd(value);
    setText('');
  };

  return (
    <form className="add-todo" onSubmit={handleSubmit}>
      <input
        className="add-todo__input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Новая задача…"
        aria-label="Текст задачи"
      />
      <button className="add-todo__button" type="submit">
        Добавить
      </button>
    </form>
  );
}

export const AddTodo = memo(AddTodoComponent);