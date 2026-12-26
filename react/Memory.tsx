/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useRef, useState } from 'react';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { InlineEdit, useReturnFocus } from './inline-edit';
import { useLocale } from './locale';
import type { MemoryProps } from './types';

export function Memory({ items, onEdit, onForget, onUndo }: MemoryProps) {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const back = useReturnFocus(root, items, editing);
  return (
    <section ref={root} className="wl-panel" aria-label={t.memory}>
      <p className="wl-text-subtitle" tabIndex={-1} data-title>{t.memory}</p>
      {items.length === 0 && <p className="wl-text-caption">{t.noMemory}</p>}
      <ul className="wl-rows">
        {items.map((item) => (
          <li key={item.id} className="wl-item wl-enter" data-row={item.id} data-forgotten={item.forgotten || undefined}>
            {editing === item.id && !item.forgotten ? (
              <InlineEdit value={item.text} onCancel={() => { back(item.id); setEditing(null); }}
                onSave={(text) => { back(item.id); setEditing(null); onEdit(item.id, text); }} />
            ) : (
              <>
                <span className="wl-item-text">
                  {item.forgotten ? <s>{item.text}</s> : item.text}
                  {(item.forgotten || item.source) && <span className="wl-text-caption">{item.forgotten ? t.forgotten : item.source}</span>}
                </span>
                <span className="wl-item-actions">
                  {item.forgotten
                    ? <Button label={t.undo} variant="secondary" size="sm" onClick={() => { back(item.id); onUndo(item.id); }} />
                    : <>
                      <IconButton label={t.edit} icon="edit" onClick={() => setEditing(item.id)} />
                      <IconButton label={t.forget} icon="trash" onClick={() => { back(item.id); onForget(item.id); }} />
                    </>}
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
