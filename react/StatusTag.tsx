import type { StatusTagProps } from './types';

export function StatusTag({ label, tone = 'neutral' }: StatusTagProps) {
  return <span className={`wl-tag wl-tone-${tone}`}>{label}</span>;
}
