import { Component, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import {
  Button, Card, Chart, Column, DataTable, Divider, Followups, KpiStrip, LocaleProvider, MetricCard, Proposal, Row,
  SourceNote, StatusTag, Text, formatCell,
} from '../react';
import type { Locale, ProposalProps } from '../react';
import { readPath, validateMessage } from './validate';
import type { Catalog, Piece, Surface, Validation } from './validate';

/** Lo que la persona hizo. El renderer solo avisa: quien cambia datos es la app. */
export interface GenUIAction {
  name: 'ask_followup' | 'open_detail' | 'apply_proposal' | 'dismiss_proposal' | 'undo_proposal';
  text?: string;
  proposalId?: string;
  context?: Record<string, unknown>;
  /** En las acciones de propuesta: exactamente lo que la persona vio. */
  proposal?: ProposalRecord;
}

/** Una propuesta guardada por la app. Es la única versión que se muestra y se aplica. */
export type ProposalRecord = Pick<ProposalProps, 'title' | 'reason' | 'changes'>;

/** Para medir. Nunca lleva textos ni datos de la persona. */
export type GenUIEvent =
  | { type: 'validation_failed'; errors: number; blocked: boolean }
  | { type: 'fallback_used'; piece: string }
  | { type: 'action'; name: GenUIAction['name'] };

export interface GenUIProps {
  catalog: Catalog;
  /** El mensaje, como objeto, como lista o como el texto JSON que llegó. */
  message: unknown;
  locale?: Locale;
  /** La misma respuesta en palabras: se muestra si el mensaje no se puede dibujar. */
  fallback?: string;
  /**
   * Las propuestas que registró la app, por proposalId. Se dibuja este registro y no lo que dice el mensaje: así un
   * agente no puede mostrar un cambio y pedir que se apruebe otro. Sin registro, la propuesta no se puede aprobar.
   */
  proposals?: Record<string, ProposalRecord>;
  /** Lo guarda la app, por proposalId. */
  proposalStates?: Record<string, ProposalProps['status']>;
  /** Marca cada pieza con su nombre. */
  inspect?: boolean;
  onAction?: (action: GenUIAction) => void;
  onEvent?: (event: GenUIEvent) => void;
}

const TEXTS = {
  es: { piece: 'Esta parte no se pudo mostrar.', message: 'No pude mostrar esta respuesta.' },
  en: { piece: 'This part could not be shown.', message: 'This answer could not be shown.' },
};

/** Cambia enlaces y funciones por su valor. Un dato ausente queda «—», nunca un cero inventado. */
export function resolveValue(value: any, data: unknown, locale: Locale): any {
  if (Array.isArray(value)) return value.map((v) => resolveValue(v, data, locale));
  if (value === null || typeof value !== 'object') return value;
  if (typeof value['@path'] === 'string') return readPath(data, value['@path']).value;
  if (typeof value['@call'] === 'string') {
    const raw = readPath(data, value.args?.value?.['@path'] ?? '').value;
    if (value['@call'] === 'formatPercent') {
      const text = formatCell(raw, 'percent', locale);
      return value.args.sign && typeof raw === 'number' && raw > 0 ? `+${text}` : text;
    }
    if (value['@call'] === 'formatDate') return formatCell(raw, 'date', locale);
    const digits = value.args?.decimals;
    if (digits === undefined || typeof raw !== 'number') return formatCell(raw, 'number', locale);
    return new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(raw);
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveValue(v, data, locale)]));
}

const asText = (v: unknown, locale: Locale) => (typeof v === 'number' ? formatCell(v, 'number', locale) : v === null || v === undefined || typeof v === 'object' ? '—' : String(v));

const entry = <T,>(record: Record<string, T>, key: string): T | undefined => (Object.hasOwn(record, key) ? record[key] : undefined);

/** Dibuja al renderizar, dentro de Guard. Llamar a la función antes dejaría el error fuera de su alcance. */
function Deferred({ draw }: { draw: () => ReactNode }) { return <>{draw()}</>; }

class Guard extends Component<{ fallback: ReactNode; onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function GenUI({ catalog, message, locale = 'en', ...rest }: GenUIProps) {
  const validation = useMemo(() => validateMessage(catalog, message, locale), [catalog, message, locale]);
  return <LocaleProvider locale={locale}><GenUIView validation={validation} locale={locale} {...rest} /></LocaleProvider>;
}

function GenUIView({ validation, locale, fallback, proposals = {}, proposalStates = {}, inspect = false, onAction, onEvent }:
  Omit<GenUIProps, 'catalog' | 'message' | 'locale'> & { validation: Validation; locale: Locale }) {
  const t = TEXTS[locale];
  const errors = validation.issues.filter((i) => i.severity === 'error');
  const broken = new Set(errors.map((i) => i.id).filter((id): id is string => id !== null));

  useEffect(() => {
    if (!errors.length) return;
    onEvent?.({ type: 'validation_failed', errors: errors.length, blocked: validation.blocked });
    if (validation.blocked) onEvent?.({ type: 'fallback_used', piece: 'message' });
    else for (const surface of validation.surfaces.values()) for (const id of broken) onEvent?.({ type: 'fallback_used', piece: String(surface.pieces.get(id)?.component ?? 'unknown') });
    // Un aviso por mensaje, no por dibujo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validation]);

  if (validation.blocked) return <Text text={fallback ?? t.message} />;

  const act = (action: GenUIAction) => { onEvent?.({ type: 'action', name: action.name }); onAction?.(action); };

  const draw = (surface: Surface, id: string): ReactNode => {
    const piece = surface.pieces.get(id);
    const part = <p className="wl-text-caption wl-fallback">{t.piece}</p>;
    if (!piece || broken.has(id)) return <div key={id}>{part}</div>;
    const body = (
      <Guard key={id} fallback={part} onFail={() => onEvent?.({ type: 'fallback_used', piece: piece.component })}>
        <Deferred draw={() => drawPiece(piece, surface, (child) => draw(surface, child))} />
      </Guard>
    );
    return inspect ? <div key={id} className="wl-inspect" data-piece={piece.component}>{body}</div> : body;
  };

  const drawPiece = (piece: Piece, surface: Surface, child: (id: string) => ReactNode): ReactNode => {
    const p = (name: string) => resolveValue(piece[name], surface.data, locale);
    const text = (name: string) => (piece[name] === undefined ? undefined : asText(p(name), locale));
    const must = (name: string) => text(name) ?? '—';
    const children = () => (piece.children as string[]).map(child);
    switch (piece.component) {
      case 'Column': return <Column spacing={piece.spacing}>{children()}</Column>;
      case 'Row': return <Row spacing={piece.spacing}>{children()}</Row>;
      case 'Card': return <Card title={text('title')}>{children()}</Card>;
      case 'KpiStrip': return <KpiStrip>{children()}</KpiStrip>;
      case 'Divider': return <Divider />;
      case 'Text': return <Text text={must('text')} variant={piece.variant} />;
      case 'StatusTag': return <StatusTag label={must('label')} tone={piece.tone} />;
      case 'MetricCard': return <MetricCard label={must('label')} value={must('value')} delta={text('delta')} comparison={text('comparison')} tone={piece.tone} />;
      case 'Chart': return <Chart title={must('title')} kind={piece.kind} data={p('data')} xKey={piece.xKey} yKey={piece.yKey} summary={must('summary')} />;
      case 'DataTable': return <DataTable caption={must('caption')} columns={p('columns')} rows={p('rows')} />;
      case 'SourceNote': return <SourceNote source={must('source')} period={text('period')} updatedAt={text('updatedAt')} />;
      case 'Followups': return <Followups items={(p('items') as unknown[]).map((i) => asText(i, locale))} onSelect={(chosen) => act({ name: 'ask_followup', text: chosen })} />;
      case 'Button': {
        const event = resolveValue(piece.action.event, surface.data, locale);
        return <Button label={must('label')} variant={piece.variant} onClick={() => act({ name: event.name, text: event.userMessage, context: event.context })} />;
      }
      case 'Proposal': {
        const proposalId = must('proposalId');
        const proposal = entry(proposals, proposalId);
        if (!proposal) throw new Error('Propuesta sin registro en la app');
        const send = (name: GenUIAction['name']) => () => act({ name, proposalId, proposal });
        return (
          <Proposal title={proposal.title} reason={proposal.reason} changes={proposal.changes} proposalId={proposalId}
            status={entry(proposalStates, proposalId) ?? 'pending'} onApply={send('apply_proposal')} onDismiss={send('dismiss_proposal')} onUndo={send('undo_proposal')} />
        );
      }
      // Una pieza sumada al catálogo y no aquí cae en el respaldo.
      default: throw new Error(`Sin dibujo para ${piece.component}`);
    }
  };

  return <>{[...validation.surfaces.values()].map((s) => <div key={s.id} className="wl-surface">{draw(s, 'root')}</div>)}</>;
}
