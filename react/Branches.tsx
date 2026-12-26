/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { IconButton } from './IconButton';
import { useLocale } from './locale';
import type { BranchesProps } from './types';

export function Branches({ label, count, index, onSelect, children }: BranchesProps) {
  const { t } = useLocale();
  // Da la vuelta en los extremos: así ningún botón se apaga con el foco encima.
  const go = (step: number) => onSelect((index + step + count) % count);
  return (
    <div className="wl-branches" role="group" aria-label={label}>
      <div key={index} className="wl-enter">{children}</div>
      {count > 1 && (
        <div className="wl-branches-nav">
          <IconButton label={t.previous} icon="chevron-left" onClick={() => go(-1)} />
          <span className="wl-text-caption wl-time" role="status"><span className="wl-hidden">{label} </span>{index + 1} {t.of} {count}</span>
          <IconButton label={t.next} icon="chevron-right" onClick={() => go(1)} />
        </div>
      )}
    </div>
  );
}
