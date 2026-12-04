import { TodoItem } from '../TodoItem';
import { AddTodo } from '../AddTodo';
import { useTodoStore } from './useTodoStore';

export function TodoList() {
  const todos = useTodoStore((state) => state.todos);
  const editingId = useTodoStore((state) => state.editingId);
  const { addTodo, toggleTodo, editTodo, removeTodo, saveTodo, cancelEdit } = useTodoStore.actions;

  return (
    <>
      {todos.length === 0 ? (
        <p className="mt-3 text-muted">No todos yet</p>
      ) : (
        <ul className="mt-3" aria-label="Todos">
          {todos.map(({ id, title, checked }) => (
            <TodoItem
              key={id}
              title={title}
              checked={checked}
              isEditing={editingId === id}
              disabled={editingId !== null && editingId !== id}
              onToggle={() => toggleTodo(id)}
              onEdit={() => editTodo(id)}
              onRemove={() => removeTodo(id)}
              onSave={(nextTitle) => saveTodo(id, nextTitle)}
              onCancel={cancelEdit}
            />
          ))}
        </ul>
      )}
      <AddTodo disabled={editingId !== null} onAdd={addTodo} />
    </>
  );
}
