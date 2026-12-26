/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import type { StreamingTextProps } from './types';

export function StreamingText({ text, streaming = false }: StreamingTextProps) {
  // Cada palabra conserva su lugar: solo aparece la que acaba de llegar.
  return (
    <p className="wl-text-body wl-stream" aria-live="polite" aria-busy={streaming}>
      {text.split(/(\s+)/).map((word, n) => (/^\s*$/.test(word) ? word : <span key={n} className={streaming ? 'wl-enter' : undefined}>{word}</span>))}
      {streaming && <span className="wl-caret" aria-hidden="true" />}
    </p>
  );
}
