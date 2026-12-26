import type { ColumnProps } from './types';

export function Column({ children, spacing = 'md' }: ColumnProps) {
  return <div className={`wl-column wl-gap-${spacing}`}>{children}</div>;
}
