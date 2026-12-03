import { Button } from '@workspace/ui';
import { Pencil, Trash } from 'lucide-react';

type TodoActionsProps = {
  title: string;
  disabled: boolean;
  onEdit: () => void;
  onRemove: () => void;
};

export function TodoActions({ title, disabled, onEdit, onRemove }: TodoActionsProps) {
  return (
    <div className="flex flex-none gap-2">
      <Button aria-label={`Edit ${title}`} title="Edit" disabled={disabled} onClick={onEdit}>
        <Pencil aria-hidden="true" />
      </Button>
      <Button aria-label={`Remove ${title}`} title="Remove" disabled={disabled} onClick={onRemove}>
        <Trash aria-hidden="true" />
      </Button>
    </div>
  );
}
