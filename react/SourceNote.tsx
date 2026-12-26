import { useLocale } from './locale';
import type { SourceNoteProps } from './types';

export function SourceNote({ source, period, updatedAt }: SourceNoteProps) {
  const { t } = useLocale();
  const parts = [`${t.source}: ${source}`, period, updatedAt && `${t.updated}: ${updatedAt}`].filter(Boolean);
  return <p className="wl-text-caption">{parts.join(' · ')}</p>;
}
