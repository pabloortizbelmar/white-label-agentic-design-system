/**
 * Valida un mensaje de interfaz contra catalog.json (forma A2UI 1.0). Sin dependencias y sin React: corre igual en
 * el servidor, en el navegador y en Node.
 *
 * Cubre las palabras de JSON Schema que usa este catálogo; no reemplaza al SDK de A2UI. Encima del esquema
 * revisa lo que un esquema no ve: el árbol, que los datos existan, que las cifras lleven fuente y que
 * ningún botón aplique un cambio por su cuenta.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Json = Record<string, any>;
export type MessageLocale = 'es' | 'en';
export interface Catalog { catalogId: string; components: Record<string, any>; functions: Record<string, any>; $defs: Record<string, any> }
export interface Piece extends Json { id: string; component: string }
/** `id` es la pieza con el problema; null cuando falla el mensaje completo. */
export interface Issue { severity: 'error' | 'warning'; id: string | null; text: string }
export interface Surface { id: string; data: unknown; pieces: Map<string, Piece> }
export interface Validation { surfaces: Map<string, Surface>; issues: Issue[]; /** Nada se puede mostrar. */ blocked: boolean }

export const LIMITS = { pieces: 60, levels: 8, changes: 5 };
const COMMON_KEYS = new Set(['id', '@accessibility', '@metadata', '@checks', 'weight']);
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const TEXTS = {
  es: {
    json: () => 'El mensaje no es JSON válido', unreadable: () => 'El mensaje no se pudo revisar', object: () => 'Cada mensaje debe ser un objeto', version: () => 'Falta "version": "1.0"',
    body: () => 'El mensaje debe traer createSurface, updateComponents o updateDataModel', empty: () => 'El mensaje no crea ninguna superficie',
    exists: (a: string) => `La superficie «${a}» ya existe`, missingSurface: (a: string) => `La superficie «${a}» no se ha creado`,
    catalog: () => 'El catalogId no es el de este catálogo', list: () => 'components debe ser una lista', noId: () => 'Hay una pieza sin id',
    repeated: () => 'El id está repetido', root: () => 'Falta la pieza con id "root"', many: (a: string) => `El máximo es ${a} piezas`,
    unknown: (a: string) => `La pieza «${a}» no existe en el catálogo`, prop: (a: string, b: string) => `«${a}» no es una prop de ${b}`,
    type: (a: string, b: string) => `${a} debe ser ${b}`, required: (a: string) => `Falta «${a}»`,
    enum: (a: string, b: string) => `${a} solo acepta: ${b}`, pattern: (a: string, b: string) => `${a} no tiene la forma ${b}`,
    min: (a: string, b: string) => `${a}: el mínimo es ${b}`, max: (a: string, b: string) => `${a}: el máximo es ${b}`,
    bound: (a: string) => `${a} debe venir de los datos: {"@path": "/ruta"} o una función del catálogo`,
    children: (a: string) => `${a} debe ser una lista de ids`, schema: (a: string) => `El catálogo usa «${a}», que este validador no cubre`,
    noPiece: (a: string) => `Apunta a «${a}», que no existe`, cycle: () => 'Se contiene a sí misma', twice: () => 'Aparece en más de un lugar',
    levels: (a: string) => `Supera los ${a} niveles`, parent: (a: string, b: string) => `No puede ir dentro de ${a}; va en ${b}`,
    child: (a: string) => `Solo acepta ${a}`, loose: () => 'No cuelga de root y no se verá', slash: (a: string) => `La ruta «${a}» debe empezar con /`,
    noData: (a: string) => `No hay datos en «${a}»`, rows: (a: string) => `${a} debe apuntar a una lista de filas`,
    column: (a: string) => `La columna «${a}» no está en los datos`, figure: (a: string) => `${a} necesita un número en los datos`,
    changes: () => `Una propuesta lleva de 1 a ${LIMITS.changes} cambios, cada uno con field, before y after`,
    apply: () => 'Solo una Proposal puede aplicar o descartar cambios', event: (a: string, b: string) => `${a} debe usar el evento ${b}`,
    one: (a: string) => `Hay más de una ${a} en la superficie`, source: () => 'Muestra cifras sin SourceNote',
    typed: (a: string) => `${a} tiene una cifra escrita a mano; enlázala si es un dato`,
  },
  en: {
    json: () => 'The message is not valid JSON', unreadable: () => 'The message could not be checked', object: () => 'Each message must be an object', version: () => 'Missing "version": "1.0"',
    body: () => 'The message must carry createSurface, updateComponents or updateDataModel', empty: () => 'The message does not create a surface',
    exists: (a: string) => `Surface "${a}" already exists`, missingSurface: (a: string) => `Surface "${a}" has not been created`,
    catalog: () => 'catalogId does not match this catalog', list: () => 'components must be a list', noId: () => 'There is a piece without an id',
    repeated: () => 'The id is repeated', root: () => 'Missing the piece with id "root"', many: (a: string) => `The maximum is ${a} pieces`,
    unknown: (a: string) => `Piece "${a}" is not in the catalog`, prop: (a: string, b: string) => `"${a}" is not a prop of ${b}`,
    type: (a: string, b: string) => `${a} must be ${b}`, required: (a: string) => `Missing "${a}"`,
    enum: (a: string, b: string) => `${a} only accepts: ${b}`, pattern: (a: string, b: string) => `${a} does not match ${b}`,
    min: (a: string, b: string) => `${a}: the minimum is ${b}`, max: (a: string, b: string) => `${a}: the maximum is ${b}`,
    bound: (a: string) => `${a} must come from the data: {"@path": "/path"} or a catalog function`,
    children: (a: string) => `${a} must be a list of ids`, schema: (a: string) => `The catalog uses "${a}", which this validator does not cover`,
    noPiece: (a: string) => `Points to "${a}", which does not exist`, cycle: () => 'Contains itself', twice: () => 'Appears in more than one place',
    levels: (a: string) => `Goes past ${a} levels`, parent: (a: string, b: string) => `Cannot go inside ${a}; it goes in ${b}`,
    child: (a: string) => `Only accepts ${a}`, loose: () => 'Does not hang from root and will not be seen', slash: (a: string) => `Path "${a}" must start with /`,
    noData: (a: string) => `There is no data at "${a}"`, rows: (a: string) => `${a} must point to a list of rows`,
    column: (a: string) => `Column "${a}" is not in the data`, figure: (a: string) => `${a} needs a number in the data`,
    changes: () => `A proposal carries 1 to ${LIMITS.changes} changes, each with field, before and after`,
    apply: () => 'Only a Proposal can apply or dismiss changes', event: (a: string, b: string) => `${a} must use the event ${b}`,
    one: (a: string) => `There is more than one ${a} on the surface`, source: () => 'Shows figures without a SourceNote',
    typed: (a: string) => `${a} has a figure typed by hand; bind it if it is data`,
  },
};

// Solo claves simples: convertir un objeto ajeno a texto puede lanzar.
const own = (o: unknown, k: unknown): boolean => (typeof k === 'string' || typeof k === 'number') && o !== null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
const isObject = (v: unknown): v is Json => v !== null && typeof v === 'object' && !Array.isArray(v);
const keysOf = (path: string) => path.slice(1).split('/').map((p) => p.replace(/~1/g, '/').replace(/~0/g, '~'));

/** Lee un JSON Pointer solo por propiedades propias. */
export function readPath(data: unknown, path: string): { found: boolean; value?: any } {
  if (path === '' || path === '/') return { found: data !== undefined, value: data };
  let v: any = data;
  for (const key of keysOf(path)) {
    if (!own(v, key)) return { found: false };
    v = v[key];
  }
  return { found: true, value: v };
}

function writePath(data: any, path: string | undefined, value: any): any {
  if (!path || path === '/') return value ?? {};
  const keys = keysOf(path);
  if (keys.some((k) => FORBIDDEN_KEYS.has(k))) return data;
  const root = data !== null && typeof data === 'object' ? data : {};
  let v = root;
  for (const k of keys.slice(0, -1)) {
    if (!own(v, k) || typeof v[k] !== 'object' || v[k] === null) v[k] = {};
    v = v[k];
  }
  const last = keys[keys.length - 1];
  if (value === null || value === undefined) delete v[last];
  else v[last] = value;
  return root;
}

const HANDLED = new Set(['$ref', 'title', 'description', 'default', 'type', 'const', 'enum', 'pattern', 'minimum', 'maximum',
  'minItems', 'maxItems', 'items', 'properties', 'required', 'oneOf', 'additionalProperties', 'returnType', 'allowedParents', 'allowedChildren']);

type Texts = (typeof TEXTS)[MessageLocale];
/** El catálogo y los datos de la superficie que se revisa. */
type Context = Catalog & { data: unknown };

function checkSchema(cat: Context, schema: Json, value: any, where: string, t: Texts, fail: (text: string) => void): void {
  const odd = Object.keys(schema).find((k) => !HANDLED.has(k));
  if (odd) return fail(t.schema(odd));
  if (schema.$ref) {
    const name = String(schema.$ref).split('/').pop()!;
    if (String(schema.$ref).startsWith('common_types.json#')) return checkCommon(cat, name, value, where, t, fail);
    const target = readPath(cat, String(schema.$ref).replace(/^#/, ''));
    return target.found ? checkSchema(cat, target.value, value, where, t, fail) : fail(t.schema(schema.$ref));
  }
  if (schema.oneOf) {
    // Con una función conocida se valida contra ella: el error dice qué argumento falla.
    if (isObject(value) && own(cat.functions, value['@call'])) return checkSchema(cat, cat.functions[value['@call']], value, where, t, fail);
    const matches = schema.oneOf.filter((s: Json) => { let ok = true; checkSchema(cat, s, value, where, t, () => { ok = false; }); return ok; });
    return matches.length === 1 ? undefined : fail(t.bound(where));
  }
  if (schema.type) {
    const kind = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
    const fits = schema.type === 'integer' ? Number.isInteger(value) : kind === schema.type;
    if (!fits) return fail(own(schema.properties, '@path') ? t.bound(where) : t.type(where, schema.type));
  }
  if (own(schema, 'const') && value !== schema.const) fail(t.type(where, `«${schema.const}»`));
  if (schema.enum && !schema.enum.includes(value)) fail(t.enum(where, schema.enum.join(', ')));
  if (schema.pattern && !(typeof value === 'string' && new RegExp(schema.pattern, 'u').test(value))) fail(t.pattern(where, schema.pattern));
  if (typeof value === 'number') {
    if (value < schema.minimum) fail(t.min(where, String(schema.minimum)));
    if (value > schema.maximum) fail(t.max(where, String(schema.maximum)));
  }
  if (Array.isArray(value)) {
    if (value.length < schema.minItems) fail(t.min(where, String(schema.minItems)));
    if (value.length > schema.maxItems) fail(t.max(where, String(schema.maxItems)));
    if (schema.items) value.forEach((v, i) => checkSchema(cat, schema.items, v, `${where}[${i}]`, t, fail));
  }
  if (isObject(value)) {
    for (const k of schema.required ?? []) if (!own(value, k)) fail(t.required(where ? `${where}.${k}` : k));
    for (const [k, v] of Object.entries(value)) {
      const path = where ? `${where}.${k}` : k;
      if (own(schema.properties, k)) checkSchema(cat, schema.properties[k], v, path, t, fail);
      else if (schema.additionalProperties === false) fail(t.prop(k, where));
    }
  }
}

function checkCommon(cat: Context, name: string, value: any, where: string, t: Texts, fail: (text: string) => void): void {
  // Las plantillas de A2UI (una pieza repetida por fila) no se usan: para filas está DataTable.
  if (name === 'ChildList') return Array.isArray(value) && value.every((v) => typeof v === 'string') ? undefined : fail(t.children(where));
  const kind = { DynamicString: 'string', DynamicNumber: 'number', DynamicBoolean: 'boolean' }[name];
  if (!kind) return fail(t.schema(name));
  if (typeof value === kind) return;
  if (isObject(value) && own(value, '@call')) return checkSchema(cat, { $ref: '#/$defs/anyFunction' }, value, where, t, fail);
  if (isObject(value) && Object.keys(value).length === 1 && typeof value['@path'] === 'string') {
    const target = readPath(cat.data, value['@path']).value;
    return target !== null && typeof target === 'object' ? fail(t.type(where, kind)) : undefined;
  }
  fail(t.type(where, `${kind} · {"@path": "/…"}`));
}

function visitObjects(value: unknown, visit: (o: Json) => void): void {
  if (Array.isArray(value)) value.forEach((v) => visitObjects(v, visit));
  else if (isObject(value)) { visit(value); Object.values(value).forEach((v) => visitObjects(v, visit)); }
}

/** Revisa los datos que cada pieza necesita para dibujarse. */
function checkData(piece: Piece, data: unknown, t: Texts, fail: (text: string) => void): void {
  let bound = true;
  visitObjects(piece, (o) => {
    if (typeof o['@path'] === 'string') {
      if (!o['@path'].startsWith('/')) { bound = false; fail(t.slash(o['@path'])); }
      else if (!readPath(data, o['@path']).found) { bound = false; fail(t.noData(o['@path'])); }
    }
    if (o['@call'] === 'formatNumber' || o['@call'] === 'formatPercent') {
      const source = o.args?.value?.['@path'];
      const { found, value } = readPath(data, typeof source === 'string' ? source : '');
      if (typeof source === 'string' && found && value !== null && typeof value !== 'number') fail(t.figure(o['@call']));
    }
  });
  if (!bound) return;
  const at = (prop: string) => (typeof piece[prop]?.['@path'] === 'string' ? readPath(data, piece[prop]['@path']).value : undefined);
  const needRows = (prop: string, columns: string[]) => {
    const rows = at(prop);
    if (!Array.isArray(rows) || !rows.every(isObject)) return fail(t.rows(prop));
    if (rows.length) columns.filter((c) => typeof c === 'string' && !rows.some((r) => own(r, c))).forEach((c) => fail(t.column(c)));
  };
  if (piece.component === 'Chart') {
    needRows('data', [piece.xKey, piece.yKey]);
    const rows = at('data');
    if (Array.isArray(rows) && rows.some((r) => own(r, piece.yKey) && r[piece.yKey] !== null && typeof r[piece.yKey] !== 'number')) fail(t.figure('yKey'));
  }
  if (piece.component === 'DataTable') needRows('rows', Array.isArray(piece.columns) ? piece.columns.map((c: Json) => c?.key) : []);
  if (piece.component === 'Proposal') {
    const changes = at('changes');
    const scalar = (v: unknown) => typeof v === 'string' || typeof v === 'number';
    const good = Array.isArray(changes) && changes.length >= 1 && changes.length <= LIMITS.changes
      && changes.every((c) => isObject(c) && typeof c.field === 'string' && scalar(c.before) && scalar(c.after));
    if (!good) fail(t.changes());
    if (typeof at('proposalId') !== 'string') fail(t.type('proposalId', 'string'));
    for (const [prop, name] of [['applyAction', 'apply_proposal'], ['dismissAction', 'dismiss_proposal']]) {
      if (piece[prop]?.event?.name !== name) fail(t.event(prop, name));
    }
  }
  // Un botón con otro texto no puede saltarse la revisión de la persona.
  if (piece.component === 'Button' && /_proposal$/.test(piece.action?.event?.name ?? '')) fail(t.apply());
}

/** Nunca lanza: un mensaje que no se puede revisar vuelve bloqueado y la app muestra su respaldo. */
export function validateMessage(cat: Catalog, input: unknown, locale: MessageLocale = 'en'): Validation {
  try {
    return inspect(cat, input, locale);
  } catch {
    // Por ejemplo, un mensaje tan anidado que agota la pila.
    return { surfaces: new Map(), issues: [{ severity: 'error', id: null, text: TEXTS[locale].unreadable() }], blocked: true };
  }
}

function inspect(cat: Catalog, input: unknown, locale: MessageLocale): Validation {
  const t = TEXTS[locale];
  const issues: Issue[] = [];
  const surfaces = new Map<string, Surface>();
  const error = (id: string | null, text: string) => { issues.push({ severity: 'error', id, text }); };
  const warn = (id: string | null, text: string) => { issues.push({ severity: 'warning', id, text }); };
  const done = () => ({ surfaces, issues, blocked: surfaces.size === 0 || issues.some((i) => i.severity === 'error' && i.id === null) });

  let messages = input;
  if (typeof input === 'string') {
    try { messages = JSON.parse(input); } catch { error(null, t.json()); return done(); }
  }

  for (const m of Array.isArray(messages) ? messages : [messages]) {
    if (!isObject(m)) { error(null, t.object()); continue; }
    if (m.version !== '1.0') error(null, t.version());
    const body = m.createSurface ?? m.updateComponents ?? m.updateDataModel;
    if (!isObject(body)) { error(null, t.body()); continue; }
    if (typeof body.surfaceId !== 'string') { error(null, t.type('surfaceId', 'string')); continue; }
    if (m.createSurface) {
      if (surfaces.has(body.surfaceId)) { error(null, t.exists(body.surfaceId)); continue; }
      if (body.catalogId !== cat.catalogId) error(null, t.catalog());
      surfaces.set(body.surfaceId, { id: body.surfaceId, data: structuredClone(body.dataModel ?? {}), pieces: new Map() });
    }
    const surface = surfaces.get(body.surfaceId);
    if (!surface) { error(null, t.missingSurface(body.surfaceId)); continue; }
    if (body.path !== undefined && typeof body.path !== 'string') { error(null, t.type('path', 'string')); continue; }
    if (body.path && !body.path.startsWith('/')) { error(null, t.slash(body.path)); continue; }
    if (m.updateDataModel) surface.data = writePath(surface.data, body.path, structuredClone(body.value));
    if (body.components === undefined) continue;
    if (!Array.isArray(body.components)) { error(null, t.list()); continue; }
    const seen = new Set<string>();
    for (const c of body.components) {
      if (!isObject(c) || typeof c.id !== 'string') { error(null, t.noId()); continue; }
      if (seen.has(c.id)) error(c.id, t.repeated());
      seen.add(c.id);
      if (typeof c.component !== 'string') { error(c.id, t.type('component', 'string')); continue; }
      surface.pieces.set(c.id, c as Piece);
    }
  }
  if (!surfaces.size) { if (!issues.length) error(null, t.empty()); return done(); }

  for (const { data, pieces } of surfaces.values()) {
    if (!pieces.has('root')) { error(null, t.root()); continue; }
    if (pieces.size > LIMITS.pieces) { error(null, t.many(String(LIMITS.pieces))); continue; }

    const reached = new Set<string>();
    const walk = (id: string, parent: Piece | null, trail: string[]) => {
      const piece = pieces.get(id);
      if (!piece) return error(id, t.noPiece(id));
      // Un árbol con vueltas no se puede dibujar por partes: se bloquea completo.
      if (trail.includes(id)) return error(null, `${id}: ${t.cycle()}`);
      if (reached.has(id)) return error(null, `${id}: ${t.twice()}`);
      reached.add(id);
      if (trail.length >= LIMITS.levels) error(null, `${id}: ${t.levels(String(LIMITS.levels))}`);
      const def = own(cat.components, piece.component) ? cat.components[piece.component] : null;
      if (!def) return error(id, t.unknown(piece.component));
      const holder = parent?.component ?? 'Surface';
      if (def.allowedParents && !def.allowedParents.includes(holder)) error(id, t.parent(holder, def.allowedParents.join(' · ')));
      const accepts = parent && cat.components[parent.component]?.allowedChildren;
      if (accepts && !accepts.includes(piece.component)) error(id, t.child(accepts.join(', ')));
      if (own(def.properties, 'children') && Array.isArray(piece.children)) {
        for (const child of piece.children) if (typeof child === 'string') walk(child, piece, [...trail, id]);
      }
    };
    walk('root', null, []);

    const count: Record<string, number> = {};
    for (const [id, piece] of pieces) {
      if (!reached.has(id)) { warn(id, t.loose()); continue; }
      const def = own(cat.components, piece.component) ? cat.components[piece.component] : null;
      if (!def) continue;
      count[piece.component] = (count[piece.component] ?? 0) + 1;
      const fail = (text: string) => error(id, text);
      checkSchema({ ...cat, data }, def, Object.fromEntries(Object.entries(piece).filter(([k]) => own(def.properties, k))), '', t, fail);
      for (const k of Object.keys(piece)) if (!own(def.properties, k) && !COMMON_KEYS.has(k)) fail(t.prop(k, piece.component));
      checkData(piece, data, t, fail);
      for (const k of ['text', 'title', 'summary', 'reason']) if (typeof piece[k] === 'string' && /\d/.test(piece[k])) warn(id, t.typed(k));
    }
    for (const kind of ['Chart', 'DataTable']) if (count[kind] > 1) warn(null, t.one(kind));
    if ((count.MetricCard || count.Chart || count.DataTable) && !count.SourceNote) error(null, t.source());
  }
  return done();
}

/** Los errores en texto, para devolvérselos al modelo. Como máximo dos intentos; después, respuesta en palabras. */
export function issuesForModel({ issues }: Validation): string {
  return issues.filter((i) => i.severity === 'error').map((i) => `- ${i.id ? `${i.id}: ` : ''}${i.text}`).join('\n');
}
