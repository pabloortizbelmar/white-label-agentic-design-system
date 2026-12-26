import { useId } from 'react';
import type { CardProps } from './types';

export function Card({ title, children }: CardProps) {
  const id = useId();
  if (!title) return <div className="wl-card">{children}</div>;
  return (
    <section className="wl-card" aria-labelledby={id}>
      <h3 id={id} className="wl-text-subtitle">{title}</h3>
      {children}
    </section>
  );
}
