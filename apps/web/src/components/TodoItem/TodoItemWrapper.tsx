import type { ReactNode } from 'react';

type TodoItemWrapperProps = {
  isEditing: boolean;
  disabled: boolean;
  children: ReactNode;
};

export function TodoItemWrapper({ isEditing, disabled, children }: TodoItemWrapperProps) {
  return (
    <li
      className={`relative isolate flex min-h-13 items-center border-b border-divider before:pointer-events-none before:absolute before:-inset-x-1 before:inset-y-1 before:-z-10 before:rounded-lg ${
        isEditing ? '' : 'has-focus-visible:before:bg-row-highlight'
      } ${disabled ? 'opacity-40' : ''} ${
        isEditing || disabled ? '' : 'hover:before:bg-row-highlight'
      }`}
    >
      {children}
    </li>
  );
}
