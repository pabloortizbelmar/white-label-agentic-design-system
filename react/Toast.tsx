import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { useLocale } from './locale';
import type { ToastProps } from './types';

const STAY = 6000;
const DRAWINGS = { success: 'check', warning: 'warning', error: 'warning' } as const;

export function Toast({ message, tone = 'success', actionLabel, onAction, onClose }: ToastProps) {
  const { t } = useLocale();
  const [held, setHeld] = useState(false);
  const close = useRef(onClose);
  close.current = onClose;

  // Con una acción a la vista se queda: nadie debería correr contra un reloj para deshacer.
  useEffect(() => {
    if (actionLabel || held) return;
    const timer = setTimeout(() => close.current(), STAY);
    return () => clearTimeout(timer);
  }, [actionLabel, held, message]);

  return (
    <div className="wl-toast" role={tone === 'error' ? 'alert' : 'status'} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <span className={`wl-ink-${tone}`}><Icon name={DRAWINGS[tone]} /></span>
      <span>{message}</span>
      {actionLabel && <button type="button" className="wl-toast-action" onClick={onAction}>{actionLabel}</button>}
      <IconButton label={t.close} icon="close" size="sm" onClick={onClose} />
    </div>
  );
}
