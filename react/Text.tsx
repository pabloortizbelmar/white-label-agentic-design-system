import type { TextProps } from './types';

const TAGS = { title: 'h2', subtitle: 'h3', body: 'p', caption: 'p' } as const;

export function Text({ text, variant = 'body' }: TextProps) {
  const Tag = TAGS[variant];
  return <Tag className={`wl-text-${variant}`}>{text}</Tag>;
}
