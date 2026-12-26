/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useState } from 'react';
import { Fold } from './fold';
import { useLocale } from './locale';
import { Mark } from './mark';
import type { PlanProps } from './types';

export function Plan({ title, steps, drafting = false }: PlanProps) {
  const { t } = useLocale();
  const [choice, setChoice] = useState<boolean | null>(null);
  const done = steps.filter((step) => step.status === 'done').length;
  const open = choice ?? (drafting || done < steps.length);
  return (
    <section className="wl-panel" aria-label={title}>
      <p className="wl-text-subtitle">{title}</p>
      <div className="wl-reasoning">
        <Fold label={drafting ? t.drafting : `${done} ${t.of} ${steps.length} ${t.ready}`} open={open} onToggle={() => setChoice(!open)}>
          <ol className="wl-steps wl-rail">
            {steps.map((step) => (
              <li key={step.id} className="wl-step wl-enter" data-status={step.status} aria-current={step.status === 'running' ? 'step' : undefined}>
                <Mark status={step.status} />
                <span className="wl-step-text">{step.title}{step.detail && <span className="wl-text-caption">{step.detail}</span>}</span>
              </li>
            ))}
          </ol>
        </Fold>
      </div>
    </section>
  );
}
