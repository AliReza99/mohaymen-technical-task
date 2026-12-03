import type { ComponentProps } from 'react';

const variants = {
  primary:
    'bg-accent text-on-accent enabled:[&:hover]:bg-accent-hover forced-colors:border forced-colors:border-[ButtonText]',
  outline: 'border border-control-border enabled:[&:hover]:bg-control-hover',
  ghost: 'enabled:[&:hover]:bg-control-hover',
};

type ButtonProps = ComponentProps<'button'> & {
  variant?: keyof typeof variants;
};

export function Button({
  className = '',
  type = 'button',
  variant = 'ghost',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`grid size-9 flex-none cursor-pointer place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus-ring disabled:cursor-default [&>svg]:size-4 [&>svg]:stroke-2 ${variants[variant]} ${className}`}
      type={type}
      {...props}
    />
  );
}
