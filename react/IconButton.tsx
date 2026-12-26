import { Icon } from './Icon';
import type { IconButtonProps } from './types';

export function IconButton({ label, icon, size = 'md', disabled = false, onClick }: IconButtonProps) {
  return (
    <button type="button" className={`wl-icon-button wl-size-${size}`} aria-label={label} title={label} disabled={disabled} onClick={onClick}>
      <Icon name={icon} size={size === 'lg' ? 'lg' : 'md'} />
    </button>
  );
}
