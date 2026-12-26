import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { IconButton } from './IconButton';
import { useLocale } from './locale';
import type { ComposerProps } from './types';

const TURN = 4500;

export function Composer({ label, ideas = [], busy = false, onSend, onStop }: ComposerProps) {
  const { t } = useLocale();
  const [text, setText] = useState('');
  const [turn, setTurn] = useState(0);
  const [touched, setTouched] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const still = touched || text !== '' || ideas.length < 2;

  // Las ideas rotan solo mientras nadie usa el campo, y nunca con movimiento reducido.
  useEffect(() => {
    if (still || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setTurn((n) => n + 1), TURN);
    return () => clearInterval(timer);
  }, [still]);

  const send = () => {
    if (busy || !text.trim()) return;
    onSend(text.trim());
    setText('');
    // El botón cambia o se apaga al enviar: el foco vuelve al campo para no perderse.
    field.current?.focus();
  };
  const stop = () => {
    onStop?.();
    field.current?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    send();
  };

  return (
    <form className="wl-composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <div className="wl-composer-field">
        <textarea ref={field} rows={1} aria-label={label} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKey}
          onFocus={() => setTouched(true)} />
        {text === '' && <span key={turn} className="wl-composer-idea" aria-hidden="true">{ideas.length ? ideas[turn % ideas.length] : label}</span>}
      </div>
      {busy && onStop
        ? <IconButton label={t.stop} icon="stop" onClick={stop} />
        : <IconButton label={t.send} icon="arrow-up" disabled={busy || !text.trim()} onClick={send} />}
    </form>
  );
}
