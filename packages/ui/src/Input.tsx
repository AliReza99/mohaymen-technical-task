import type { ComponentProps } from 'react';

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={`h-9 min-w-0 flex-1 rounded-lg border border-control-border bg-surface px-3 py-1 text-sm/6 placeholder:text-placeholder focus:border-control-focus-border focus:outline-none disabled:cursor-default forced-colors:focus:border-[Highlight] ${className}`}
      {...props}
    />
  );
}
