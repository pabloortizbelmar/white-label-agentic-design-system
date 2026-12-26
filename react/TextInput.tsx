import { useId } from 'react';
import { useLocale } from './locale';
import type { TextInputProps } from './types';

export function TextInput({
  label, value, onChange, type = 'text', placeholder, hint, error, required = false, disabled = false,
}: TextInputProps) {
  const id = useId();
  const { t } = useLocale();
  const notes = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div className="wl-field">
      <label className="wl-label" htmlFor={id}>{label}{required && <span className="wl-label-note"> ({t.required})</span>}</label>
      {hint && <p id={`${id}-hint`} className="wl-text-caption">{hint}</p>}
      <input id={id} className="wl-input" type={type} value={value} placeholder={placeholder} required={required} disabled={disabled}
        aria-invalid={error ? true : undefined} aria-describedby={notes || undefined} onChange={(e) => onChange(e.target.value)} />
      {error && <p id={`${id}-error`} className="wl-field-error">{error}</p>}
    </div>
  );
}
