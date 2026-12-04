import { lazy, Suspense } from 'react';
import type { ComponentProps } from 'react';
import { ErrorBoundary } from '../ErrorBoundary';
import { AddTodoError, AddTodoSkeleton } from './AddTodoFallbacks';

const RemoteAddTodo = lazy(() =>
  import('todoForm/AddTodo').then(({ AddTodo }) => ({ default: AddTodo }))
);

export function AddTodo(props: ComponentProps<typeof RemoteAddTodo>) {
  return (
    <ErrorBoundary fallback={<AddTodoError />}>
      <Suspense fallback={<AddTodoSkeleton />}>
        <RemoteAddTodo {...props} />
      </Suspense>
    </ErrorBoundary>
  );
}
