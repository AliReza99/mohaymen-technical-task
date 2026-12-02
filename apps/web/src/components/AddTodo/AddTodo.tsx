import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '../Button';
import { Input } from '../Input';

type AddTodoProps = {
  disabled: boolean;
  onAdd: (title: string) => void;
};

export function AddTodo({ disabled, onAdd }: AddTodoProps) {
  const [title, setTitle] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled) return;

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAdd(trimmedTitle);
    setTitle('');
  }

  return (
    <form className="mt-4 flex items-center gap-2" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-todo">
        New todo
      </label>
      <Input
        className="disabled:opacity-40"
        id="new-todo"
        placeholder="Add a todo..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        disabled={disabled}
        required
      />
      <Button
        className="disabled:opacity-40"
        variant="primary"
        type="submit"
        aria-label="Add todo"
        disabled={disabled}
      >
        <Plus aria-hidden="true" />
      </Button>
    </form>
  );
}
