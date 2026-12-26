// Ejemplo completo: una red de bicicletas de arriendo. Los datos son inventados.
// Cada respuesta es un mensaje con forma A2UI 1.0, guardado de antemano: aquí no hay un modelo detrás.
// Para conectar uno, reemplaza `answer` por la llamada a tu servidor: el validador y el renderer no cambian.
type Lang = 'es' | 'en';

export type QuestionId = 'week' | 'stations' | 'move' | 'workshop' | 'empty' | 'broken';
export interface Station { id: string; bikes: number; docks: number }

const CATALOG_ID = 'https://example.com/white-label/catalog/v1.json';
const MOVED = 12;

export const STATIONS: Station[] = [
  { id: 'market', bikes: 2, docks: 24 },
  { id: 'north', bikes: 4, docks: 20 },
  { id: 'university', bikes: 9, docks: 22 },
  { id: 'museum', bikes: 11, docks: 18 },
  { id: 'harbor', bikes: 15, docks: 20 },
  { id: 'park', bikes: 22, docks: 24 },
];

const NAMES: Record<string, Record<Lang, string>> = {
  market: { es: 'Mercado', en: 'Market' },
  north: { es: 'Estación Norte', en: 'North Station' },
  university: { es: 'Universidad', en: 'University' },
  museum: { es: 'Museo', en: 'Museum' },
  harbor: { es: 'Puerto', en: 'Harbor' },
  park: { es: 'Parque', en: 'Park' },
};

const QUESTIONS: Record<QuestionId, Record<Lang, string>> = {
  week: { es: '¿Cómo va la semana?', en: 'How is the week going?' },
  stations: { es: '¿Qué estación tiene menos bicicletas?', en: 'Which station has the fewest bikes?' },
  move: { es: 'Propón un traslado para Mercado', en: 'Suggest a move for Market' },
  workshop: { es: '¿Por qué hay bicicletas en el taller?', en: 'Why are bikes in the workshop?' },
  empty: { es: 'Muéstrame los viajes de la estación nueva', en: 'Show me trips from the new station' },
  broken: { es: 'Muéstrame una respuesta con errores', en: 'Show me an answer with mistakes' },
};

export const questions = (lang: Lang): { id: QuestionId; label: string }[] =>
  (Object.keys(QUESTIONS) as QuestionId[]).map((id) => ({ id, label: QUESTIONS[id][lang] }));

const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const CLUES: [QuestionId, RegExp][] = [
  ['broken', /error|mistake|rota|broken|falla/],
  ['empty', /nueva|new station|sin datos|no data/],
  ['workshop', /taller|workshop|repar|repair|averi/],
  ['move', /mover|mueve|traslad|propon|move|suggest|balance|reparte/],
  ['stations', /estacion|station|menos|fewest|vacia|empty/],
  ['week', /semana|week|viaje|trip|como va|how/],
];

/** Lee la pregunta escrita. Devuelve null si no hay una respuesta guardada para ella. */
export function match(text: string): QuestionId | null {
  const exact = (Object.keys(QUESTIONS) as QuestionId[]).find((id) => Object.values(QUESTIONS[id]).includes(text));
  return exact ?? CLUES.find(([, clue]) => clue.test(plain(text)))?.[0] ?? null;
}

/** Lo que hace la app, y no el agente, cuando la persona aprueba el traslado. */
export function applyMove(stations: Station[]): Station[] {
  return stations.map((s) => (s.id === 'market' ? { ...s, bikes: s.bikes + MOVED } : s.id === 'park' ? { ...s, bikes: s.bikes - MOVED } : s));
}

/** La propuesta que la app guarda. El mensaje la cita por su id, y la persona aprueba esta versión. */
export function moveProposal(lang: Lang, stations: Station[] = STATIONS) {
  const t = (es: string, en: string) => (lang === 'es' ? es : en);
  const bikes = (id: string) => stations.find((s) => s.id === id)!.bikes;
  return {
    id: 'move-park-market',
    title: t('Mover bicicletas de Parque a Mercado', 'Move bikes from Park to Market'),
    reason: t('Mercado se vacía antes de las nueve y Parque amanece casi lleno.', 'Market runs empty before nine, and Park starts the day almost full.'),
    changes: [
      { field: t('Bicicletas en Mercado', 'Bikes at Market'), before: bikes('market'), after: bikes('market') + MOVED },
      { field: t('Bicicletas en Parque', 'Bikes at Park'), before: bikes('park'), after: bikes('park') - MOVED },
    ],
  };
}

const path = (p: string) => ({ '@path': p });
const call = (name: string, p: string, args = {}) => ({ '@call': name, args: { value: path(p), ...args } });
const ask = (name: string) => ({ event: { name } });

function message(surfaceId: string, dataModel: object, components: object[]) {
  return [{ version: '1.0', createSurface: { surfaceId, catalogId: CATALOG_ID, dataModel, components } }];
}

/** El mensaje de cada pregunta. Las cifras viven en `dataModel`; las piezas solo apuntan a ellas. */
export function answer(id: QuestionId, lang: Lang, stations: Station[] = STATIONS) {
  const t = (es: string, en: string) => (lang === 'es' ? es : en);
  const q = (key: QuestionId) => QUESTIONS[key][lang];
  const root = (...children: string[]) => ({ id: 'root', component: 'Column', children, spacing: 'lg' });
  const text = (body: string) => ({ id: 'answer', component: 'Text', variant: 'body', text: body });
  const source = (name: string, period?: string) => ({
    id: 'source', component: 'SourceNote', source: name, ...(period ? { period } : {}), updatedAt: call('formatDate', '/updatedAt'),
  });
  const next = (...keys: QuestionId[]) => ({ id: 'next', component: 'Followups', items: keys.map(q) });
  const updatedAt = '2026-12-20';
  const weekPeriod = t('14 al 20 de diciembre', '14 to 20 December');

  if (id === 'week') {
    const days = t('Lun Mar Mié Jue Vie Sáb Dom', 'Mon Tue Wed Thu Fri Sat Sun').split(' ');
    const trips = [610, 655, 640, 702, 748, 812, 653].map((value, i) => ({ day: days[i], trips: value }));
    return message('week', { updatedAt, trips, total: 4820, change: 8, minutes: 17, minutesChange: -3, available: 91, availableChange: 0 }, [
      root('answer', 'numbers', 'chart', 'source', 'next'),
      text(t('La semana va al alza, y el sábado fue el día más movido.', 'The week is trending up, and Saturday was the busiest day.')),
      { id: 'numbers', component: 'KpiStrip', children: ['trips', 'minutes', 'available'] },
      { id: 'trips', component: 'MetricCard', label: t('Viajes', 'Trips'), value: call('formatNumber', '/total'), delta: call('formatPercent', '/change', { sign: true }), comparison: t('contra la semana anterior', 'versus last week'), tone: 'success' },
      { id: 'minutes', component: 'MetricCard', label: t('Minutos por viaje', 'Minutes per trip'), value: call('formatNumber', '/minutes'), delta: call('formatPercent', '/minutesChange', { sign: true }), comparison: t('contra la semana anterior', 'versus last week') },
      { id: 'available', component: 'MetricCard', label: t('Bicicletas en servicio', 'Bikes in service'), value: call('formatPercent', '/available'), delta: call('formatPercent', '/availableChange'), comparison: t('igual que la semana anterior', 'same as last week') },
      { id: 'chart', component: 'Chart', title: t('Viajes por día', 'Trips per day'), kind: 'line', data: path('/trips'), xKey: 'day', yKey: 'trips', summary: t('Los viajes suben de lunes a sábado y bajan el domingo.', 'Trips climb from Monday to Saturday and dip on Sunday.') },
      source(t('Registro de viajes', 'Trip log'), weekPeriod),
      next('stations', 'workshop'),
    ]);
  }

  if (id === 'stations') {
    const rows = [...stations].sort((a, b) => a.bikes - b.bikes)
      .map((s) => ({ station: NAMES[s.id][lang], bikes: s.bikes, docks: s.docks, share: Math.round((s.bikes / s.docks) * 100) }));
    return message('stations', { updatedAt, rows }, [
      root('answer', 'table', 'source', 'next'),
      text(t(`${rows[0].station} es la que tiene menos. ${rows.at(-1)!.station} es la que tiene más.`, `${rows[0].station} has the fewest. ${rows.at(-1)!.station} has the most.`)),
      { id: 'table', component: 'DataTable', caption: t('Bicicletas por estación, de menos a más', 'Bikes per station, fewest first'), rows: path('/rows'), columns: [
        { key: 'station', label: t('Estación', 'Station'), format: 'text' },
        { key: 'bikes', label: t('Bicicletas', 'Bikes'), format: 'number' },
        { key: 'docks', label: t('Anclajes', 'Docks'), format: 'number' },
        { key: 'share', label: t('Ocupación', 'Full'), format: 'percent' },
      ] },
      source(t('Sensores de estación', 'Station sensors')),
      next('move', 'week'),
    ]);
  }

  if (id === 'move') {
    const market = stations.find((s) => s.id === 'market')!;
    if (market.bikes >= MOVED) {
      return message('move', {}, [
        root('answer', 'next'),
        text(t('Mercado ya tiene bicicletas suficientes. No hace falta otro traslado.', 'Market already has enough bikes. No other move is needed.')),
        next('stations', 'week'),
      ]);
    }
    const { id: proposalId, title, reason, changes } = moveProposal(lang, stations);
    return message('move', { updatedAt, id: proposalId, changes }, [
      root('answer', 'proposal', 'source'),
      text(t('Se puede cubrir Mercado con bicicletas que sobran en Parque.', 'Market can be covered with spare bikes from Park.')),
      { id: 'proposal', component: 'Proposal', title, reason, changes: path('/changes'), proposalId: path('/id'), applyAction: ask('apply_proposal'), dismissAction: ask('dismiss_proposal') },
      source(t('Sensores de estación', 'Station sensors')),
    ]);
  }

  if (id === 'workshop') {
    return message('workshop', { updatedAt, reasons: [
      { reason: t('Frenos', 'Brakes'), bikes: 14 }, { reason: t('Neumáticos', 'Tyres'), bikes: 11 },
      { reason: t('Cadena', 'Chain'), bikes: 6 }, { reason: t('Luces', 'Lights'), bikes: 3 },
    ] }, [
      root('answer', 'chart', 'source', 'next'),
      text(t('Los frenos son el motivo más común, seguidos por los neumáticos.', 'Brakes are the most common reason, followed by tyres.')),
      { id: 'chart', component: 'Chart', title: t('Bicicletas en el taller, por motivo', 'Bikes in the workshop, by reason'), kind: 'bar', data: path('/reasons'), xKey: 'reason', yKey: 'bikes', summary: t('Frenos y neumáticos suman la mayor parte de las bicicletas en el taller.', 'Brakes and tyres account for most of the bikes in the workshop.') },
      source(t('Órdenes del taller', 'Workshop orders'), weekPeriod),
      next('week', 'stations'),
    ]);
  }

  if (id === 'empty') {
    return message('empty', { updatedAt, trips: [] }, [
      root('answer', 'chart', 'source', 'next'),
      text(t('La estación nueva todavía no registra viajes.', 'The new station has no trips yet.')),
      { id: 'chart', component: 'Chart', title: t('Viajes por día', 'Trips per day'), kind: 'line', data: path('/trips'), xKey: 'day', yKey: 'trips', summary: t('Sin viajes registrados.', 'No trips recorded.') },
      source(t('Registro de viajes', 'Trip log'), weekPeriod),
      next('week', 'stations'),
    ]);
  }

  // Rota a propósito: una pieza que no existe y un gráfico sin su resumen. Lo demás se muestra igual.
  return message('broken', { updatedAt, total: 4820, trips: [] }, [
    root('answer', 'numbers', 'gauge', 'chart', 'source'),
    text(t('Estas son las cifras de la semana.', 'These are the figures for the week.')),
    { id: 'numbers', component: 'KpiStrip', children: ['trips'] },
    { id: 'trips', component: 'MetricCard', label: t('Viajes', 'Trips'), value: call('formatNumber', '/total') },
    { id: 'gauge', component: 'Gauge', value: path('/total') },
    { id: 'chart', component: 'Chart', title: t('Viajes por día', 'Trips per day'), kind: 'line', data: path('/trips'), xKey: 'day', yKey: 'trips' },
    source(t('Registro de viajes', 'Trip log'), weekPeriod),
  ]);
}
