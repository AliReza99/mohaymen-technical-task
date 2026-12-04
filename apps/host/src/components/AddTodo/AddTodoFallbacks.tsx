export function AddTodoError() {
  return (
    <p className="py-2 text-muted" role="alert">
      The add form is unavailable. Reload the page to try again.
    </p>
  );
}

export function AddTodoSkeleton() {
  return (
    <div className="mt-4 flex items-center gap-2 motion-safe:animate-pulse" role="status">
      <span className="sr-only">Loading add form…</span>
      <div className="h-9 min-w-0 flex-1 rounded-lg bg-control-hover" aria-hidden="true" />
      <div className="size-9 flex-none rounded-lg bg-control-hover" aria-hidden="true" />
    </div>
  );
}
