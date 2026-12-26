/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useState } from 'react';
import { Fold } from './fold';
import { useLocale } from './locale';
import { SourceEntry } from './source-entry';
import type { SourceListProps } from './types';

export function SourceList({ sources, defaultOpen = false }: SourceListProps) {
  const { t } = useLocale();
  const [open, setOpen] = useState(defaultOpen);
  if (sources.length === 0) return null;
  return (
    <div className="wl-reasoning">
      <Fold label={`${sources.length} ${sources.length === 1 ? t.oneSource : t.manySources}`} open={open} onToggle={() => setOpen(!open)}>
        <ol>{sources.map((source, n) => <li key={source.id}><SourceEntry source={source} number={n + 1} /></li>)}</ol>
      </Fold>
    </div>
  );
}
