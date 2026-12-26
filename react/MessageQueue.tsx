/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useRef, useState } from 'react';
import { IconButton } from './IconButton';
import { InlineEdit, useReturnFocus } from './inline-edit';
import { useLocale } from './locale';
import type { MessageQueueProps } from './types';

export function MessageQueue({ messages, onRemove, onEdit, onMoveUp, onSendNow }: MessageQueueProps) {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const back = useReturnFocus(root, messages, editing);
  if (messages.length === 0) return null;
  return (
    <section ref={root} className="wl-panel" aria-label={t.queue}>
      <p className="wl-panel-head" tabIndex={-1} data-title><span className="wl-text-subtitle">{t.queue}</span><span className="wl-text-caption wl-time">{messages.length}</span></p>
      <ol className="wl-rows">
        {messages.map((message, n) => (
          <li key={message.id} className="wl-item wl-enter" data-row={message.id}>
            {editing === message.id && onEdit ? (
              <InlineEdit value={message.text} onCancel={() => { back(message.id); setEditing(null); }}
                onSave={(text) => { back(message.id); setEditing(null); onEdit(message.id, text); }} />
            ) : (
              <>
                <span className="wl-item-text">{message.text}</span>
                <span className="wl-item-actions">
                  {onSendNow && <IconButton label={t.sendNow} icon="arrow-right" onClick={() => { back(message.id); onSendNow(message.id); }} />}
                  {onMoveUp && n > 0 && <IconButton label={t.moveUp} icon="arrow-up" onClick={() => { back(message.id); onMoveUp(message.id); }} />}
                  {onEdit && <IconButton label={t.edit} icon="edit" onClick={() => setEditing(message.id)} />}
                  <IconButton label={t.remove} icon="close" onClick={() => { back(message.id); onRemove(message.id); }} />
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
