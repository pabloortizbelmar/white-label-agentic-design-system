import { formatCell, useLocale } from './locale';
import type { DataTableProps } from './types';

export function DataTable({ caption, columns, rows }: DataTableProps) {
  const { locale, t } = useLocale();
  const side = (format?: string) => (format === 'number' || format === 'percent' ? 'wl-end' : undefined);
  return (
    <div className="wl-table-frame" role="region" aria-label={caption} tabIndex={0}>
      <table className="wl-table">
        <caption>{caption}</caption>
        <thead>
          <tr>{columns.map((c) => <th key={c.key} scope="col" className={side(c.format)}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={columns.length}>{t.noData}</td></tr>}
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((c, j) => {
                const text = formatCell(Object.hasOwn(row, c.key) ? row[c.key] : undefined, c.format ?? 'text', locale);
                return j === 0
                  ? <th key={c.key} scope="row" className={side(c.format)}>{text}</th>
                  : <td key={c.key} className={side(c.format)}>{text}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
