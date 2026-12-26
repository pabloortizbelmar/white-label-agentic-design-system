import { Icon } from './Icon';
import { useLocale } from './locale';

export type Status = 'pending' | 'running' | 'done' | 'error';

/** El dibujo del estado y su palabra para el lector de pantalla. */
export function Mark({ status }: { status: Status }) {
  const { t } = useLocale();
  return (
    <span className={`wl-mark wl-mark-${status}`}>
      {status === 'done' && <Icon name="check" size="sm" />}
      {status === 'error' && <Icon name="close" size="sm" />}
      {status === 'running' && <span className="wl-pulse" aria-hidden="true" />}
      <span className="wl-hidden">{t[status]}: </span>
    </span>
  );
}
