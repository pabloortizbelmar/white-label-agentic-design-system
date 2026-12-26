import { useLocale } from './locale';
import type { FollowupsProps } from './types';

export function Followups({ items, onSelect }: FollowupsProps) {
  const { t } = useLocale();
  return (
    <ul className="wl-followups" role="list" aria-label={t.followups}>
      {items.slice(0, 3).map((item) => (
        <li key={item}><button type="button" className="wl-followup" onClick={() => onSelect?.(item)}>{item}</button></li>
      ))}
    </ul>
  );
}
