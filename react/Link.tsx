import { Icon } from './Icon';
import { useLocale } from './locale';
import type { LinkProps } from './types';

export function Link({ label, href, external = false }: LinkProps) {
  const { t } = useLocale();
  return (
    <a className="wl-link" href={href} {...(external ? { rel: 'noreferrer' } : {})}>
      {label}
      {external && <><Icon name="external" size="sm" /><span className="wl-hidden"> ({t.external})</span></>}
    </a>
  );
}
