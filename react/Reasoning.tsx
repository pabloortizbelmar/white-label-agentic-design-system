/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useState } from 'react';
import { Fold } from './fold';
import { formatCell, useLocale } from './locale';
import type { ReasoningProps } from './types';

export function Reasoning({ steps, running = false, seconds }: ReasoningProps) {
  const { locale, t } = useLocale();
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? running;
  const time = seconds === undefined ? '' : ` · ${formatCell(Math.round(seconds * 10) / 10, 'number', locale)} ${t.seconds}`;
  return (
    <div className="wl-reasoning" data-running={running || undefined}>
      <Fold label={running ? t.checking : `${t.checked}${time}`} open={open} onToggle={() => setChoice(!open)}>
        <ol className="wl-thread">
          {steps.map((step) => (
            <li key={step.id} className="wl-enter">{step.text}{step.source && <span className="wl-text-caption"> {step.source}</span>}</li>
          ))}
        </ol>
      </Fold>
    </div>
  );
}
