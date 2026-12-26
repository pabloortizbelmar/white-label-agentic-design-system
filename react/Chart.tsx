import { useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { DataTable } from './DataTable';
import { formatCell, useLocale } from './locale';
import type { ChartProps } from './types';

/** El techo del eje: un número redondo por encima del máximo. */
function ceiling(max: number) {
  if (max <= 0) return 1;
  const step = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 2.5, 5, 10].map((n) => n * step).find((n) => n >= max) ?? max;
}

export function Chart({ title, kind, data, xKey, yKey, summary }: ChartProps) {
  const { locale, t } = useLocale();
  const [active, setActive] = useState<number | null>(null);
  const points = data.map((row) => ({ label: typeof row[xKey] === 'object' ? '—' : String(row[xKey] ?? '—'), value: typeof row[yKey] === 'number' ? row[yKey] : null }));
  const max = ceiling(Math.max(0, ...points.map((p) => p.value ?? 0)));
  const number = (n: number | null) => formatCell(n, 'number', locale);
  const at = (i: number) => (points.length > 1 ? (i / (points.length - 1)) * 100 : 50);
  const height = (n: number) => 100 - (Math.max(0, n) / max) * 100;
  const point = active === null ? null : points[active];

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    setActive(Math.round(share * (points.length - 1)));
  };

  // Un dato ausente corta la línea: no se dibuja como cero.
  let path = '';
  points.forEach((p, i) => {
    if (p.value !== null) path += `${i > 0 && points[i - 1].value !== null ? 'L' : 'M'}${at(i)} ${height(p.value)} `;
  });

  return (
    <figure className="wl-chart">
      <figcaption>
        <span className="wl-text-subtitle">{title}</span>
        <span className="wl-text-body">{summary}</span>
      </figcaption>
      {points.length === 0 && <p className="wl-text-caption">{t.noData}</p>}
      {points.length > 0 && kind === 'bar' && (
        <div className="wl-bars" aria-hidden="true">
          {points.map((p, i) => (
            <div key={i} className="wl-bar">
              <span>{p.label}</span>
              <span className="wl-bar-track"><i style={{ '--share': `${((p.value ?? 0) / max) * 100}%` } as CSSProperties} /></span>
              <b>{number(p.value)}</b>
            </div>
          ))}
        </div>
      )}
      {points.length > 0 && kind === 'line' && (
        <div className="wl-line" aria-hidden="true">
          <p className="wl-text-caption wl-line-read">{point ? `${point.label}: ${number(point.value)}` : '\u00a0'}</p>
          <div className="wl-line-axis">{[max, max / 2, 0].map((n) => <span key={n}>{number(n)}</span>)}</div>
          <div className="wl-line-plot" onPointerMove={follow} onPointerDown={follow} onPointerLeave={() => setActive(null)}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              {[0, 50, 100].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} />)}
              <path d={path} />
            </svg>
            {points.map((p, i) => p.value !== null && (
              <i key={i} data-active={i === active || undefined} style={{ left: `${at(i)}%`, top: `${height(p.value)}%` }} />
            ))}
          </div>
          <div className="wl-line-labels">
            {points.map((p, i) => <span key={i} data-edge={i % Math.ceil(points.length / 7) === 0 || undefined}>{p.label}</span>)}
          </div>
        </div>
      )}
      {points.length > 0 && (
        <details className="wl-details">
          <summary>{t.showData}</summary>
          <DataTable caption={title} rows={data} columns={[{ key: xKey, label: '' }, { key: yKey, label: title, format: 'number' }]} />
        </details>
      )}
    </figure>
  );
}
