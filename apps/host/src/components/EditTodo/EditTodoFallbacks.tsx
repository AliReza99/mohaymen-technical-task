import { Button } from '@workspace/ui';
import { X } from 'lucide-react';

type EditTodoFallbackProps = {
  onCancel: () => void;
};

export function EditTodoError({ onCancel }: EditTodoFallbackProps) {
  return (
    <div className="flex items-center gap-2 py-2">
      <p className="text-muted" role="alert">
        The edit form is unavailable. Reload the page to try again.
      </p>
      <button type="button" className="cursor-pointer underline" onClick={onCancel}>
        Cancel
      </button>
    </div>
  );
}

export function EditTodoSkeleton({ onCancel }: EditTodoFallbackProps) {
  return (
    <div className="flex w-full items-center gap-2">
      <div
        className="flex min-w-0 flex-1 items-center gap-2 motion-safe:animate-pulse"
        role="status"
      >
        <span className="sr-only">Loading edit form…</span>
        <div className="h-9 min-w-0 flex-1 rounded-lg bg-control-hover" aria-hidden="true" />
        <div className="size-9 flex-none rounded-lg bg-control-hover" aria-hidden="true" />
      </div>
      <Button variant="outline" aria-label="Cancel" title="Cancel" onClick={onCancel}>
        <X aria-hidden="true" />
      </Button>
    </div>
  );
}
