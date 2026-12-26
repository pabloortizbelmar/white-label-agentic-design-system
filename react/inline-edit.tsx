import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Button } from './Button';
import { useLocale } from './locale';

/** Corrige un texto en su lugar. Enter guarda, Escape cancela y un texto vacío no se guarda. */
export function InlineEdit({ value, onSave, onCancel }: { value: string; onSave: (text: string) => void; onCancel: () => void }) {
  const { t } = useLocale();
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(value);
  const save = () => { if (text.trim()) onSave(text.trim()); };
  useEffect(() => { field.current?.focus(); field.current?.select(); }, []);
  return (
    <form className="wl-inline-edit" onSubmit={(e) => { e.preventDefault(); save(); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && !e.nativeEvent.isComposing) { e.stopPropagation(); onCancel(); } }}>
      <input ref={field} className="wl-input" aria-label={t.editText} value={text} onChange={(e) => setText(e.target.value)} />
      <div className="wl-actions">
        <Button label={t.save} size="sm" disabled={!text.trim()} onClick={save} />
        <Button label={t.cancel} variant="ghost" size="sm" onClick={onCancel} />
      </div>
    </form>
  );
}

/**
 * Devuelve el foco cuando una acción cambia la lista: al primer botón de la fila o, si ya no está, al título.
 * `root` va en el contenedor, `data-row` en cada fila y `data-title` en el título.
 */
export function useReturnFocus(root: RefObject<HTMLElement | null>, items: unknown, editing: string | null) {
  const pending = useRef<string | null>(null);
  useEffect(() => {
    if (pending.current === null || editing !== null) return;
    const id = pending.current;
    pending.current = null;
    const row = [...(root.current?.querySelectorAll<HTMLElement>('[data-row]') ?? [])].find((el) => el.dataset.row === id);
    (row?.querySelector('button') ?? root.current?.querySelector<HTMLElement>('[data-title]'))?.focus();
  }, [root, items, editing]);
  return (id: string) => { pending.current = id; };
}
