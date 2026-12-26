/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { Fragment, useId, useState } from 'react';
import { useLocale } from './locale';
import { SourceEntry } from './source-entry';
import type { CitedTextProps } from './types';

export function CitedText({ parts, sources }: CitedTextProps) {
  const id = useId();
  const { t } = useLocale();
  const [open, setOpen] = useState<string | null>(null);
  const [part, source] = (open ?? '').split('/').map(Number);
  const shown = open === null ? undefined : sources[source];
  return (
    <div className="wl-cited">
      <p className="wl-text-body">
        {parts.map((piece, p) => {
          // La última palabra viaja con sus números: ninguno queda solo al inicio de una línea.
          const cut = piece.text.trimEnd().lastIndexOf(' ') + 1;
          return (
          <Fragment key={p}>
            <span className="wl-cited-part" data-active={(shown && part === p) || undefined}>{piece.text.slice(0, cut)}<span className="wl-cited-end">{piece.text.slice(cut)}
            {(piece.cite ?? []).map((ref) => {
              const n = sources.findIndex((s) => s.id === ref);
              if (n < 0) return null;
              const key = `${p}/${n}`;
              return (
                <button key={ref} type="button" className="wl-cite" aria-label={`${t.source} ${n + 1}: ${sources[n].title}`} aria-expanded={open === key} aria-controls={id}
                  onClick={() => setOpen(open === key ? null : key)}>{n + 1}</button>
              );
            })}
            </span></span>
            {' '}
          </Fragment>
          );
        })}
      </p>
      <div id={id} role="status">{shown && <div key={open} className="wl-cited-source wl-enter"><SourceEntry source={shown} number={source + 1} /></div>}</div>
    </div>
  );
}
