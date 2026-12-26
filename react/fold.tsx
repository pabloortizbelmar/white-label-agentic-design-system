import { useId } from 'react';
import type { ReactNode } from 'react';
import { Icon } from './Icon';

/** Una línea que abre y cierra una lista. La usan las piezas de conversación; no es una pieza del catálogo. */
export function Fold({ label, open, onToggle, children }: { label: ReactNode; open: boolean; onToggle: () => void; children: ReactNode }) {
  const id = useId();
  return (
    <>
      <button type="button" className="wl-reasoning-toggle" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span>{label}</span><Icon name="chevron-down" size="sm" />
      </button>
      <div id={id} className="wl-fold" data-open={open || undefined} inert={!open}>{children}</div>
    </>
  );
}
