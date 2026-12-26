import { useLocale } from './locale';
import type { SkeletonProps } from './types';

const BLOCKS = { text: 3, card: 2, chart: 1, table: 4 };

export function Skeleton({ shape = 'text' }: SkeletonProps) {
  const { t } = useLocale();
  return (
    <div className={`wl-skeleton wl-skeleton-${shape}`} role="status">
      <span className="wl-hidden">{t.loading}</span>
      {Array.from({ length: BLOCKS[shape] }, (_, i) => <i key={i} aria-hidden="true" />)}
    </div>
  );
}
