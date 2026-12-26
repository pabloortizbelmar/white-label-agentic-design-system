import type { RowProps } from './types';

export function Row({ children, spacing = 'md' }: RowProps) {
  return <div className={`wl-row wl-gap-${spacing}`}>{children}</div>;
}
