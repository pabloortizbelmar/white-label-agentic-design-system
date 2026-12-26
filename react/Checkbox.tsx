import { useId } from 'react';
import { Icon } from './Icon';
import type { CheckboxProps } from './types';

export function Checkbox({ label, checked, onChange, hint, disabled = false }: CheckboxProps) {
  const id = useId();
  return (
    <div className="wl-checkbox">
      <label>
        <input type="checkbox" checked={checked} disabled={disabled} aria-describedby={hint ? id : undefined}
          onChange={(e) => onChange(e.target.checked)} />
        <span className="wl-check"><Icon name="check" size="sm" /></span>
        <span>{label}</span>
      </label>
      {hint && <p id={id} className="wl-text-caption">{hint}</p>}
    </div>
  );
}
