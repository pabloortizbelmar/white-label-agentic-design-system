import type { MetricCardProps } from './types';

export function MetricCard({ label, value, delta, comparison, tone = 'neutral' }: MetricCardProps) {
  return (
    <div className="wl-metric">
      <p className="wl-text-caption">{label}</p>
      <p className="wl-metric-value">{value}</p>
      {(delta || comparison) && (
        <p className="wl-text-caption">
          {delta && <span className={`wl-metric-delta wl-ink-${tone}`}>{delta}</span>} {comparison}
        </p>
      )}
    </div>
  );
}
