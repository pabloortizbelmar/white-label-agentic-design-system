import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { Cell, ColumnFormat } from './types';

/** Textos fijos de las piezas. Para otro idioma, agrega una entrada con las mismas claves. */
const TEXTS = {
  es: {
    you: 'Tú', agent: 'Agente', send: 'Enviar', stop: 'Detener', close: 'Cerrar', cancel: 'Cancelar', retry: 'Intentar de nuevo',
    apply: 'Aplicar', dismiss: 'Ahora no', undo: 'Deshacer', before: 'Antes', after: 'Después', what: 'Qué cambia',
    applying: 'Aplicando el cambio', applied: 'Listo, el cambio quedó aplicado.', dismissed: 'No se cambió nada.',
    undone: 'Deshecho. Todo volvió a como estaba.', failed: 'No se pudo aplicar. Nada cambió.',
    checking: 'Revisando', checked: 'Qué revisé', followups: 'Para seguir', showData: 'Ver los datos', noData: 'Todavía no hay datos',
    source: 'Fuente', updated: 'Actualizado', loading: 'Cargando', required: 'obligatorio', external: 'abre otro sitio', seconds: 's',
    pending: 'Pendiente', running: 'En curso', done: 'Hecho', error: 'Con error', drafting: 'Armando el plan', of: 'de', ready: 'listos',
    call: 'consulta', calls: 'consultas', withError: 'con error', oneSource: 'fuente', manySources: 'fuentes',
    queue: 'En espera', sendNow: 'Enviar ahora', moveUp: 'Subir un lugar', edit: 'Editar', editText: 'Editar el texto', remove: 'Quitar', save: 'Guardar',
    previous: 'Versión anterior', next: 'Versión siguiente', restore: 'Volver a este punto', restored: 'Volviste a este punto.', redo: 'Rehacer',
    memory: 'Lo que recuerdo', noMemory: 'Todavía no recuerdo nada.', forget: 'Olvidar', forgotten: 'Olvidado',
  },
  en: {
    you: 'You', agent: 'Agent', send: 'Send', stop: 'Stop', close: 'Close', cancel: 'Cancel', retry: 'Try again',
    apply: 'Apply', dismiss: 'Not now', undo: 'Undo', before: 'Before', after: 'After', what: 'What changes',
    applying: 'Applying the change', applied: 'Done, the change was applied.', dismissed: 'Nothing was changed.',
    undone: 'Undone. Everything is back as it was.', failed: 'It could not be applied. Nothing changed.',
    checking: 'Checking', checked: 'What I checked', followups: 'To go on', showData: 'See the data', noData: 'No data yet',
    source: 'Source', updated: 'Updated', loading: 'Loading', required: 'required', external: 'opens another site', seconds: 's',
    pending: 'Pending', running: 'In progress', done: 'Done', error: 'Failed', drafting: 'Writing the plan', of: 'of', ready: 'done',
    call: 'call', calls: 'calls', withError: 'failed', oneSource: 'source', manySources: 'sources',
    queue: 'Waiting', sendNow: 'Send now', moveUp: 'Move up', edit: 'Edit', editText: 'Edit the text', remove: 'Remove', save: 'Save',
    previous: 'Previous version', next: 'Next version', restore: 'Go back to this point', restored: 'You went back to this point.', redo: 'Redo',
    memory: 'What I remember', noMemory: 'I don’t remember anything yet.', forget: 'Forget', forgotten: 'Forgotten',
  },
} as const;

export type Locale = keyof typeof TEXTS;

const LocaleContext = createContext<Locale>('en');

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: TEXTS[locale] };
}

/** Un dato ausente se muestra como «—»: cero es un dato, vacío no. */
export function formatCell(value: Cell, format: ColumnFormat, locale: Locale): string {
  if (value === null || value === undefined || value === '' || typeof value === 'object') return '—';
  if (format === 'date' && typeof value === 'string') {
    const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(date);
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return '—';
    // El signo menos tipográfico: el guion se lee como separador.
    const minus = (text: string) => text.replace('-', '−');
    if (format === 'percent') return minus(new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(value / 100));
    return minus(new Intl.NumberFormat(locale, { useGrouping: 'always', maximumFractionDigits: 2 } as Intl.NumberFormatOptions).format(value));
  }
  return String(value);
}
