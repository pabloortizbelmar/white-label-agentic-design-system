import { useEffect, useId, useRef } from 'react';
import { Button } from './Button';
import { formatCell, useLocale } from './locale';
import type { ProposalProps } from './types';

export function Proposal({ title, reason, changes, status = 'pending', onApply, onDismiss, onUndo }: ProposalProps) {
  const id = useId();
  const { locale, t } = useLocale();
  const result = useRef<HTMLParagraphElement>(null);
  const box = useRef<HTMLElement>(null);
  const acted = useRef(false);
  const act = (fn?: () => void) => () => { acted.current = true; fn?.(); };

  // El botón que se apretó desaparece: el foco pasa al resultado, solo si la persona actuó aquí.
  useEffect(() => {
    if (!acted.current || status === 'pending' || status === 'applying') return;
    acted.current = false;
    if (document.activeElement === document.body || box.current?.contains(document.activeElement)) result.current?.focus();
  }, [status]);

  const messages = { pending: '', applying: t.applying, applied: t.applied, dismissed: t.dismissed, undone: t.undone, error: t.failed };
  const cell = (v: string | number) => formatCell(v, typeof v === 'number' ? 'number' : 'text', locale);
  return (
    <section ref={box} className="wl-proposal" aria-labelledby={id} data-status={status}>
      <h3 id={id} className="wl-text-subtitle">{title}</h3>
      <p className="wl-text-body">{reason}</p>
      <table className="wl-table">
        <caption className="wl-hidden">{t.what}</caption>
        <thead><tr><td></td><th scope="col">{t.before}</th><th scope="col">{t.after}</th></tr></thead>
        <tbody>
          {changes.map((c) => <tr key={c.field}><th scope="row">{c.field}</th><td>{cell(c.before)}</td><td><b>{cell(c.after)}</b></td></tr>)}
        </tbody>
      </table>
      <p ref={result} role="status" tabIndex={-1} className={`wl-proposal-result wl-ink-${{ applied: 'success', error: 'error' }[status as string] ?? 'neutral'}`}>
        {messages[status]}
      </p>
      {status === 'pending' && (
        <div className="wl-actions">
          <Button label={t.apply} onClick={act(onApply)} />
          <Button label={t.dismiss} variant="ghost" onClick={act(onDismiss)} />
        </div>
      )}
      {status === 'applying' && <div className="wl-actions"><Button label={t.apply} busy /></div>}
      {status === 'applied' && onUndo && <div className="wl-actions"><Button label={t.undo} variant="secondary" iconStart="undo" onClick={act(onUndo)} /></div>}
      {status === 'error' && (
        <div className="wl-actions">
          <Button label={t.retry} onClick={act(onApply)} />
          <Button label={t.dismiss} variant="ghost" onClick={act(onDismiss)} />
        </div>
      )}
    </section>
  );
}
