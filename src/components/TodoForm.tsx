import { useState, type FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTodo } from '../api/todos';

export function TodoForm() {
  const [title, setTitle] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      setTitle('');
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    mutation.mutate(title);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-form__input"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Новая задача…"
        disabled={mutation.isPending}
        aria-label="Текст задачи"
      />
      <button className="todo-form__submit" type="submit" disabled={mutation.isPending || !title.trim()}>
        {mutation.isPending ? 'Добавление…' : 'Добавить'}
      </button>

      {mutation.isError && (
        <p className="todo-form__error" role="alert">
          {mutation.error instanceof Error ? mutation.error.message : 'Ошибка при добавлении'}
        </p>
      )}
    </form>
  );
}