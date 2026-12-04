import { lazy, Suspense } from 'react';
import type { ComponentProps } from 'react';
import { ErrorBoundary } from '../ErrorBoundary';
import { EditTodoError, EditTodoSkeleton } from './EditTodoFallbacks';

const RemoteEditTodo = lazy(() =>
  import('todoForm/EditTodo').then(({ EditTodo }) => ({ default: EditTodo }))
);

export function EditTodo(props: ComponentProps<typeof RemoteEditTodo>) {
  return (
    <ErrorBoundary fallback={<EditTodoError onCancel={props.onCancel} />}>
      <Suspense fallback={<EditTodoSkeleton onCancel={props.onCancel} />}>
        <RemoteEditTodo {...props} />
      </Suspense>
    </ErrorBoundary>
  );
}
