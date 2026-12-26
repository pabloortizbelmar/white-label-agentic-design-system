import { Button } from './Button';
import { Icon } from './Icon';
import { useLocale } from './locale';
import type { ErrorStateProps } from './types';

export function ErrorState({ title, detail, onRetry }: ErrorStateProps) {
  const { t } = useLocale();
  return (
    <div className="wl-state wl-state-error" role="alert">
      <span className="wl-ink-error"><Icon name="warning" /></span>
      <p className="wl-text-subtitle">{title}</p>
      {detail && <p className="wl-text-body">{detail}</p>}
      {onRetry && <Button label={t.retry} variant="secondary" size="sm" iconStart="refresh" onClick={onRetry} />}
    </div>
  );
}
