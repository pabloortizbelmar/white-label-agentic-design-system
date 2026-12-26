import { Children } from 'react';
import type { KpiStripProps } from './types';

export function KpiStrip({ children }: KpiStripProps) {
  // role="list": Safari quita la semántica de lista cuando no hay viñetas.
  return <ul className="wl-kpis" role="list">{Children.map(children, (child) => <li>{child}</li>)}</ul>;
}
