import { EditTodo } from '../EditTodo';
import { Todo } from './Todo';
import { TodoActions } from './TodoActions';
import { TodoItemWrapper } from './TodoItemWrapper';

type TodoItemProps = {
  title: string;
  checked: boolean;
  isEditing: boolean;
  disabled: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onRemove: () => void;
  onSave: (title: string) => void;
  onCancel: () => void;
};

export function TodoItem({
  title,
  checked,
  isEditing,
  disabled,
  onToggle,
  onEdit,
  onRemove,
  onSave,
  onCancel,
}: TodoItemProps) {
  return (
    <TodoItemWrapper isEditing={isEditing} disabled={disabled}>
      {isEditing ? (
        <EditTodo initialTitle={title} onSave={onSave} onCancel={onCancel} />
      ) : (
        <>
          <Todo title={title} checked={checked} disabled={disabled} onToggle={onToggle} />
          <TodoActions title={title} disabled={disabled} onEdit={onEdit} onRemove={onRemove} />
        </>
      )}
    </TodoItemWrapper>
  );
}
