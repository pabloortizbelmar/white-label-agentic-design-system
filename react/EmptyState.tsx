import { Button } from './Button';
import type { EmptyStateProps } from './types';

export function EmptyState({ title, detail, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="wl-state">
      <p className="wl-text-subtitle">{title}</p>
      {detail && <p className="wl-text-body">{detail}</p>}
      {actionLabel && <Button label={actionLabel} variant="secondary" size="sm" onClick={onAction} />}
    </div>
  );
}
