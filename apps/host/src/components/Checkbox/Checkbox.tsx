import { Check } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

type CheckboxProps = Pick<ComponentProps<'input'>, 'checked' | 'disabled' | 'onChange'> & {
  children: ReactNode;
};

export function Checkbox({ checked, disabled, onChange, children }: CheckboxProps) {
  return (
    <label className="relative flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2.5 px-2 py-1 has-disabled:cursor-default">
      <input
        className="peer absolute size-px opacity-0 forced-colors:static forced-colors:size-auto forced-colors:opacity-100"
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span
        className="grid size-4.5 flex-none place-items-center rounded-sm border-2 peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-focus-ring forced-colors:hidden"
        aria-hidden="true"
      >
        {checked && <Check className="size-3.5 stroke-3" />}
      </span>
      {children}
    </label>
  );
}
