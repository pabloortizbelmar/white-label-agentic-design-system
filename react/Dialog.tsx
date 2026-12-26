import { useEffect, useId, useRef } from 'react';
import { Button } from './Button';
import { useLocale } from './locale';
import type { DialogProps } from './types';

export function Dialog({ open, title, children, confirmLabel, danger = false, onConfirm, onClose }: DialogProps) {
  const id = useId();
  const { t } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const actions = useRef<HTMLDivElement>(null);

  // <dialog> nativo: encierra el foco, cierra con Escape y devuelve el foco a quien lo abrió.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      actions.current?.querySelector('button')?.focus();
    } else if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog ref={dialog} className="wl-dialog" aria-labelledby={id} onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="wl-dialog-body">
        <h2 id={id} className="wl-text-title">{title}</h2>
        {children}
        <div ref={actions} className="wl-actions">
          <Button label={t.cancel} variant="secondary" onClick={onClose} />
          <Button label={confirmLabel} variant={danger ? 'danger' : 'primary'} onClick={onConfirm} />
        </div>
      </div>
    </dialog>
  );
}
