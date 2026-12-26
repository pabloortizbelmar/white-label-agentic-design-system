/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { Button } from './Button';
import { Icon } from './Icon';
import { useLocale } from './locale';
import type { CheckpointProps } from './types';

export function Checkpoint({ label, detail, status = 'saved', onRestore, onRedo }: CheckpointProps) {
  const { t } = useLocale();
  const restored = status === 'restored';
  return (
    <div className="wl-checkpoint" data-status={status}>
      <Icon name="bookmark" size="sm" />
      <span className="wl-step-text">
        {label}
        <span className="wl-text-caption" role="status">{restored ? t.restored : detail}</span>
      </span>
      {(!restored || onRedo) && <Button label={restored ? t.redo : t.restore} variant="secondary" size="sm" onClick={restored ? onRedo : onRestore} />}
    </div>
  );
}
