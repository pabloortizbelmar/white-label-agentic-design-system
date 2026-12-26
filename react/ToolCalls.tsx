/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useState } from 'react';
import { Fold } from './fold';
import { formatCell, useLocale } from './locale';
import { Mark } from './mark';
import type { ToolCallsProps } from './types';

export function ToolCalls({ calls }: ToolCallsProps) {
  const { locale, t } = useLocale();
  const [choice, setChoice] = useState<boolean | null>(null);
  const live = calls.findLast((call) => call.status === 'running');
  const failed = calls.filter((call) => call.status === 'error').length;
  const open = choice ?? (live !== undefined || failed > 0);
  const total = `${calls.length} ${calls.length === 1 ? t.call : t.calls}${failed ? ` · ${failed} ${t.withError}` : ''}`;
  return (
    <div className="wl-reasoning">
      <Fold label={live ? live.label : total} open={open} onToggle={() => setChoice(!open)}>
        <ol className="wl-steps">
          {calls.map((call) => (
            <li key={call.id} className="wl-step wl-enter" data-status={call.status}>
              <Mark status={call.status} />
              <span className="wl-step-text">
                {call.label}
                {call.detail && <span className="wl-text-caption">{call.detail}</span>}
                {call.result && <span className={call.status === 'error' ? 'wl-text-caption wl-ink-error' : 'wl-text-caption'}>{call.result}</span>}
              </span>
              {call.seconds !== undefined && <span className="wl-text-caption wl-time">{formatCell(Math.round(call.seconds * 10) / 10, 'number', locale)} {t.seconds}</span>}
            </li>
          ))}
        </ol>
      </Fold>
    </div>
  );
}
