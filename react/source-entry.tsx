import { Link } from './Link';

export interface Source { id: string; title: string; url?: string; snippet?: string }

/** Solo se enlaza una dirección web: lo demás se muestra como texto. */
export const isWeb = (url?: string): url is string => /^https?:\/\//i.test(url ?? '');

export function SourceEntry({ source, number }: { source: Source; number: number }) {
  return (
    <span className="wl-source">
      <span className="wl-source-number" aria-hidden="true">{number}</span>
      <span className="wl-source-text">
        {isWeb(source.url) ? <Link label={source.title} href={source.url} external /> : <span>{source.title}</span>}
        {source.snippet && <span className="wl-text-caption">{source.snippet}</span>}
      </span>
    </span>
  );
}
