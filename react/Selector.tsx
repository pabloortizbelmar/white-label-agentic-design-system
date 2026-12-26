import { useId } from 'react';
import { Icon } from './Icon';
import type { SelectorProps } from './types';

export function Selector({ label, options, value, onChange, variant = 'segmented', hideLabel = false }: SelectorProps) {
  const id = useId();
  const labelClass = hideLabel ? 'wl-hidden' : 'wl-label';
  if (variant === 'menu') {
    return (
      <div className="wl-field">
        <label className={labelClass} htmlFor={id}>{label}</label>
        <span className="wl-select">
          <select id={id} className="wl-input" value={value} onChange={(e) => onChange(e.target.value)}>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <Icon name="chevron-down" size="sm" />
        </span>
      </div>
    );
  }
  return (
    <fieldset className="wl-field wl-fieldset">
      <legend className={labelClass}>{label}</legend>
      <div className="wl-segmented">
        {options.map((o) => (
          <label key={o.value} className="wl-segment">
            <input type="radio" name={id} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
