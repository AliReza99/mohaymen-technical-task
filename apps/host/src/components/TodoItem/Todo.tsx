import { Checkbox } from '../Checkbox';

type TodoProps = {
  title: string;
  checked: boolean;
  disabled: boolean;
  onToggle: () => void;
};

export function Todo({ title, checked, disabled, onToggle }: TodoProps) {
  return (
    <Checkbox checked={checked} disabled={disabled} onChange={onToggle}>
      <span className="wrap-anywhere peer-checked:line-through select-none">{title}</span>
    </Checkbox>
  );
}
