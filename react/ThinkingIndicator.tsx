/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import type { ThinkingIndicatorProps } from './types';

export function ThinkingIndicator({ label }: ThinkingIndicatorProps) {
  return (
    <p className="wl-thinking" role="status">
      <span className="wl-dots" aria-hidden="true"><i /><i /><i /></span>
      <span key={label} className="wl-enter">{label}</span>
    </p>
  );
}
