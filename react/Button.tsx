import { Icon } from './Icon';
import type { ButtonProps } from './types';

export function Button({ label, variant = 'primary', size = 'md', iconStart, busy = false, disabled = false, onClick }: ButtonProps) {
  return (
    <button type="button" className={`wl-button wl-button-${variant} wl-size-${size}`} disabled={disabled}
      aria-disabled={busy || undefined} aria-busy={busy || undefined} onClick={busy ? undefined : onClick}>
      {busy ? <span className="wl-pulse" aria-hidden="true" /> : iconStart && <Icon name={iconStart} size="sm" />}
      {label}
    </button>
  );
}
