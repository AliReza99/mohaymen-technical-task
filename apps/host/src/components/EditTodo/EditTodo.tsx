import { Check, X } from 'lucide-react';
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '../Button';
import { Input } from '../Input';

type EditTodoProps = {
  initialTitle: string;
  onSave: (title: string) => void;
  onCancel: () => void;
};

export function EditTodo({ initialTitle, onSave, onCancel }: EditTodoProps) {
  const [title, setTitle] = useState(initialTitle);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onSave(trimmedTitle);
  }

  return (
    <form
      className="flex w-full items-center gap-2"
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
      }}
    >
      <label className="sr-only" htmlFor="edit-todo">
        Edit todo
      </label>
      <Input
        autoFocus
        id="edit-todo"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />
      <div className="flex flex-none gap-2">
        <Button variant="primary" type="submit" aria-label="Save todo" title="Save">
          <Check aria-hidden="true" />
        </Button>
        <Button variant="outline" aria-label="Cancel" title="Cancel" onClick={onCancel}>
          <X aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
