import { TodoItem } from '../TodoItem';

export type Todo = {
  id: string;
  title: string;
  checked: boolean;
};

type TodoListProps = {
  todos: readonly Todo[];
  editingId: string | null;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onRemove: (id: string) => void;
  onSave: (id: string, title: string) => void;
  onCancel: () => void;
};

export function TodoList({
  todos,
  editingId,
  onToggle,
  onEdit,
  onRemove,
  onSave,
  onCancel,
}: TodoListProps) {
  if (todos.length === 0) {
    return <p className="mt-3 text-muted">No todos yet</p>;
  }

  return (
    <ul className="mt-3" aria-label="Todos">
      {todos.map(({ id, title, checked }) => (
        <TodoItem
          key={id}
          title={title}
          checked={checked}
          isEditing={editingId === id}
          disabled={editingId !== null && editingId !== id}
          onToggle={() => onToggle(id)}
          onEdit={() => onEdit(id)}
          onRemove={() => onRemove(id)}
          onSave={(nextTitle) => onSave(id, nextTitle)}
          onCancel={onCancel}
        />
      ))}
    </ul>
  );
}
