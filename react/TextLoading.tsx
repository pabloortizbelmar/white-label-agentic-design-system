/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { useLocale } from './locale';
import type { TextLoadingProps } from './types';

export function TextLoading({ label, texts, current, interval = 1600, showElapsed = false }: TextLoadingProps) {
  const { t } = useLocale();
  const [own, setOwn] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const last = texts.length - 1;

  // Sin `current` avanza sola y se queda en la última etapa: nunca vuelve a empezar.
  useEffect(() => {
    if (current !== undefined || own >= last) return;
    const timer = setTimeout(() => setOwn(own + 1), interval);
    return () => clearTimeout(timer);
  }, [current, own, last, interval]);

  useEffect(() => {
    if (!showElapsed) return;
    const start = Date.now();
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(timer);
  }, [showElapsed]);

  const stage = Math.max(0, Math.min(Math.trunc(current ?? own), last));
  const text = texts[stage] ?? label;
  return (
    <p className="wl-thinking" role="status">
      <span className="wl-hidden">{label}</span>
      <span key={stage} className="wl-wave wl-enter" aria-hidden="true">
        {Array.from(text).map((letter, n) => <span key={n} style={{ '--n': n } as CSSProperties}>{letter}</span>)}
      </span>
      {showElapsed && <span className="wl-text-caption wl-time" aria-hidden="true">{elapsed} {t.seconds}</span>}
    </p>
  );
}
