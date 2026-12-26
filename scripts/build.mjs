#!/usr/bin/env node
// Genera desde los tokens y los contratos todo lo que no se escribe a mano:
// react/tokens.css, react/types.ts, catalog.json, ds.json, DESIGN.md y llms.txt.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { aplanar, leerTokens, resolver } from './lib/tokens.mjs';

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = (ruta) => JSON.parse(readFileSync(ruta, 'utf8'));
const GRUPOS = ['layout', 'content', 'actions', 'input', 'data', 'conversation', 'feedback'];

export function leerContratos(raiz = RAIZ) {
  return readdirSync(join(raiz, 'contracts')).filter((f) => /^[A-Z].*\.json$/.test(f))
    .map((f) => leer(join(raiz, 'contracts', f)))
    .sort((a, b) => GRUPOS.indexOf(a.group) - GRUPOS.indexOf(b.group) || a.name.localeCompare(b.name));
}

/* ---------- tokens.css ---------- */

const enRem = (px) => `${Number((px / 16).toFixed(4))}rem`;

function valorCss(tipo, valor, ruta) {
  if (tipo === 'color') return valor.hex;
  // Letra y espacio crecen con el tamaño de letra de la persona; radios y controles no.
  if (tipo === 'dimension') return ['font', 'space'].includes(ruta[0]) ? enRem(valor.value) : `${valor.value}px`;
  if (tipo === 'duration') return `${valor.value}${valor.unit}`;
  if (tipo === 'cubicBezier') return `cubic-bezier(${valor.join(', ')})`;
  if (tipo === 'fontFamily') return valor.map((f) => (f.includes(' ') ? `"${f}"` : f)).join(', ');
  return String(valor);
}

function generarCss(tokens, p) {
  const primitivo = (ruta) => `--${p}-${ruta[0] === 'color' ? ['palette', ...ruta.slice(1)].join('-') : ruta.join('-')}`;
  const alias = (a) => `var(${primitivo(a.slice(1, -1).split('.'))})`;
  const bloque = (arbol) => aplanar(arbol).map((t) => `  ${primitivo(t.ruta)}: ${valorCss(t.tipo, t.valor, t.ruta)};`).join('\n');
  const roles = aplanar({ color: tokens.roles.color });
  roles.forEach((r) => { resolver(tokens, r.valor); resolver(tokens, r.oscuro); });
  const rol = (r) => `--${p}-${r.ruta.slice(1).join('-')}`;
  const claro = roles.map((r) => `  ${rol(r)}: ${alias(r.valor)};`).join('\n');
  const oscuro = roles.map((r) => `  ${rol(r)}: ${alias(r.oscuro)};`).join('\n');
  const movimiento = aplanar({ motion: tokens.roles.motion });
  const mover = movimiento.map((m) => `  --${p}-${m.ruta.join('-')}: ${alias(m.valor.duration)} ${alias(m.valor.timingFunction)};`).join('\n');
  const quieto = movimiento.map((m) => `    --${p}-${m.ruta.join('-')}: 0ms linear;`).join('\n');
  const M = `data-${p}-mode`;
  const B = `data-${p}-brand`;
  const sangrar = (t) => t.replace(/^/gm, '  ');
  return `/* Generado por scripts/build.mjs desde tokens/. No se edita a mano. */

:root {
${bloque(tokens.primitivos)}
${mover}
}

/* Marcas: solo reemplazan primitivos. "base" vuelve a la marca de partida dentro de otra. */
[${B}="base"] {\n${bloque(tokens.primitivos)}\n}

${tokens.marcas.map((m) => `[${B}="${m.id}"] {\n${bloque(m.tokens)}\n}`).join('\n\n')}

/* Roles en claro. Se repiten donde cambia la marca o el modo para que se recalculen ahí. */
:root,
[${B}],
[${M}="light"] {
  color-scheme: light;
${claro}
}

/* Roles en oscuro. */
[${M}="dark"],
[${M}="dark"] [${B}]:not([${M}]) {
  color-scheme: dark;
${oscuro}
}

@media (prefers-color-scheme: dark) {
  :root:not([${M}]),
  :root:not([${M}]) [${B}]:not([${M}]) {
    color-scheme: dark;
${sangrar(oscuro)}
  }
}

/* Quien pide menos movimiento recibe los cambios sin viaje. */
@media (prefers-reduced-motion: reduce) {
  :root {
${quieto}
  }
}
`;
}

/* ---------- types.ts ---------- */

const TS = {
  string: 'string', text: 'string', value: 'string', key: 'string', id: 'string', number: 'number', boolean: 'boolean',
  icon: 'IconName', children: 'ReactNode', rows: 'Row[]', columns: 'Column[]', changes: 'Change[]', texts: 'string[]',
};

function generarTipos(contratos) {
  const interfaces = contratos.map((c) => {
    const props = Object.entries(c.props).filter(([, d]) => d.only !== 'agent').map(([n, d]) => {
      const tipo = d.ts ?? (d.type === 'enum' ? d.values.map((v) => `'${v}'`).join(' | ') : TS[d.type]);
      if (!tipo) throw new Error(`${c.name}.${n}: el tipo ${d.type} necesita «ts»`);
      const base = d.default !== undefined ? ` Por defecto: ${d.default}.` : '';
      return `  /** ${d.description.es}${base} */\n  ${n}${d.required ? '' : '?'}: ${tipo};`;
    }).join('\n');
    return `/** ${c.purpose.es} */\nexport interface ${c.name}Props {${props ? `\n${props}\n` : ''}}`;
  });
  return `// Generado por scripts/build.mjs desde contracts/. No se edita a mano.
import type { ReactNode } from 'react';

export type Cell = string | number | boolean | null | undefined;
export type Row = Record<string, Cell>;
export type ColumnFormat = 'text' | 'number' | 'percent' | 'date';
export interface Column { key: string; label: string; format?: ColumnFormat }
export interface Change { field: string; before: string | number; after: string | number }
export type IconName = IconProps['name'];

${interfaces.join('\n\n')}
`;
}

/* ---------- catalog.json (forma A2UI 1.0) ---------- */

function generarCatalogo(contratos, funciones, config) {
  const t = (par) => par[config.language];
  const comun = (n) => ({ $ref: `common_types.json#/$defs/${n}` });
  const def = (n) => ({ $ref: `#/$defs/${n}` });
  const esquema = (d) => {
    const e = {
      string: comun('DynamicString'), text: comun('DynamicString'), number: comun('DynamicNumber'), boolean: comun('DynamicBoolean'),
      value: def('BoundValue'), id: def('BoundPath'), rows: def('BoundPath'), changes: def('BoundPath'), action: def('ClosedAction'),
      children: comun('ChildList'), key: { type: 'string' }, enum: { type: 'string', enum: d.values },
      texts: { type: 'array', minItems: 1, ...(d.max ? { maxItems: d.max } : {}), items: comun('DynamicString') },
      columns: {
        type: 'array', minItems: 1, maxItems: 6,
        items: {
          type: 'object', required: ['key', 'label'], additionalProperties: false,
          properties: { key: { type: 'string' }, label: comun('DynamicString'), format: { type: 'string', enum: ['text', 'number', 'percent', 'date'] } },
        },
      },
    }[d.type];
    if (!e) throw new Error(`El agente no puede recibir una prop de tipo ${d.type}`);
    return { ...e, description: t(d.description), ...(d.default !== undefined ? { default: d.default } : {}) };
  };
  const delAgente = contratos.filter((c) => c.agent);
  const components = Object.fromEntries(delAgente.map((c) => {
    const props = Object.entries(c.props).filter(([, d]) => d.only !== 'react');
    return [c.name, {
      type: 'object',
      description: `${t(c.purpose)} ${c.criteria.use.map(t).join(' ')}`,
      ...c.composition,
      properties: { component: { const: c.name }, ...Object.fromEntries(props.map(([n, d]) => [n, esquema(d)])) },
      required: ['component', ...props.filter(([, d]) => d.required).map(([n]) => n)],
    }];
  }));
  const functions = Object.fromEntries(Object.entries(funciones).map(([n, f]) => [n, {
    type: 'object', description: t(f.purpose), returnType: 'string',
    properties: {
      '@call': { const: n },
      args: { type: 'object', properties: { value: def('BoundPath'), ...f.args }, required: ['value'], additionalProperties: false },
    },
    required: ['@call', 'args'], additionalProperties: false,
  }]));
  const evitar = delAgente.flatMap((c) => c.criteria.avoid.map((a) => `- ${c.name} → ${a.instead}: ${t(a.when)}`)).join('\n');
  const reglas = {
    en: `## How to compose
- Start with one Column as root. Answer first in Text, then the evidence, then how to go on.
- One idea per surface: at most one Chart and one DataTable.
- Never put a Card inside a Card.

## Data
- Never write a figure yourself. Every figure comes from the data model with {"@path": "/…"} or a format function.
- Any surface with figures carries a SourceNote.
- If the data is not there, say so in Text. Do not fill the gap.

## Actions
- You never change data. Propose it with Proposal; the person approves and the app applies it.
- Buttons only use the events in ClosedAction.

## Limits
- Waiting, reasoning, fields and errors belong to the app. Do not ask for them.
- No colors, sizes or styles: pick a piece and its variant.

## Pick another piece
${evitar}`,
    es: `## Cómo componer
- Parte con una sola Column como raíz. Primero la respuesta en Text, después la evidencia y al final cómo seguir.
- Una idea por superficie: como máximo un Chart y una DataTable.
- Nunca una Card dentro de otra Card.

## Datos
- Nunca escribas una cifra. Toda cifra viene del modelo de datos con {"@path": "/…"} o con una función de formato.
- Toda superficie con cifras lleva SourceNote.
- Si el dato no está, dilo en Text. No rellenes el hueco.

## Acciones
- Nunca cambias datos. Lo propones con Proposal; la persona aprueba y la app lo aplica.
- Los botones solo usan los eventos de ClosedAction.

## Límites
- La espera, el razonamiento, los campos y los errores son de la app. No los pidas.
- Sin colores, medidas ni estilos: eliges una pieza y su variante.

## Elegir otra pieza
${evitar}`,
  }[config.language];
  return {
    $schema: 'https://json-schema.org/draft/2020-12/schema', $id: config.catalogId, catalogId: config.catalogId, protocolVersion: '1.0',
    title: config.name, description: `${delAgente.length} / ${contratos.length}`, instructions: reglas, components, functions,
    $defs: {
      BoundPath: { type: 'object', properties: { '@path': { type: 'string', pattern: '^/' } }, required: ['@path'], additionalProperties: false },
      BoundValue: { oneOf: [def('BoundPath'), def('anyFunction')] },
      ClosedAction: {
        type: 'object',
        properties: {
          event: {
            type: 'object',
            properties: {
              name: { type: 'string', enum: ['ask_followup', 'open_detail', 'apply_proposal', 'dismiss_proposal'] },
              context: { type: 'object' }, userMessage: comun('DynamicString'),
            },
            required: ['name'], additionalProperties: false,
          },
        },
        required: ['event'], additionalProperties: false,
      },
      anyComponent: { oneOf: delAgente.map((c) => ({ $ref: `#/components/${c.name}` })), discriminator: { propertyName: 'component' } },
      anyFunction: { oneOf: Object.keys(functions).map((n) => ({ $ref: `#/functions/${n}` })) },
    },
  };
}

/* ---------- vistas para agentes ---------- */

const ROTULOS = {
  en: { generado: 'Generated from tokens/ and contracts/. Do not edit.', roles: 'Color roles', piezas: 'Pieces', agente: 'agent can ask for it', app: 'only the app shows it', usar: 'Use', no: 'Not', cambio: 'use', props: 'Props', a11y: 'Accessibility', obligatoria: 'required', defecto: 'default' },
  es: { generado: 'Generado desde tokens/ y contracts/. No se edita.', roles: 'Roles de color', piezas: 'Piezas', agente: 'el agente puede pedirla', app: 'solo la muestra la app', usar: 'Usar', no: 'No usar', cambio: 'usa', props: 'Props', a11y: 'Accesibilidad', obligatoria: 'obligatoria', defecto: 'por defecto' },
};

function generarDesign(contratos, tokens, config) {
  const L = config.language;
  const r = ROTULOS[L];
  const p = config.prefix;
  const roles = aplanar({ color: tokens.roles.color }).map((x) => `- \`--${p}-${x.ruta.slice(1).join('-')}\``).join('\n');
  const piezas = contratos.map((c) => {
    const props = Object.entries(c.props).map(([n, d]) => {
      const notas = [d.values?.join(' | '), d.required && r.obligatoria, d.default !== undefined && `${r.defecto} ${d.default}`, d.only && `${d.only}`].filter(Boolean).join('; ');
      return `- \`${n}\` (${d.type}${notas ? `; ${notas}` : ''}): ${d.description[L]}`;
    }).join('\n');
    return `### ${c.name}\n\n${c.purpose[L]} _${c.agent ? r.agente : r.app}._\n\n${[
      ...c.criteria.use.map((u) => `- ${r.usar}: ${u[L]}`),
      ...c.criteria.avoid.map((a) => `- ${r.no}: ${a.when[L]} → ${r.cambio} ${a.instead}`),
      ...c.accessibility.map((a) => `- ${r.a11y}: ${a[L]}`)].join('\n')}${props ? `\n\n${r.props}:\n\n${props}` : ''}`;
  }).join('\n\n');
  return `# ${config.name}\n\n${r.generado}\n\n## ${r.roles}\n\n${roles}\n\n## ${r.piezas}\n\n${piezas}\n`;
}

function generarLlms(contratos, config) {
  const L = config.language;
  const intro = {
    en: 'React pieces, tokens and a catalog so an agent can compose interface. The agent composes, the design system decides, the person approves.',
    es: 'Piezas React, tokens y un catálogo para que un agente componga interfaz. El agente compone, el design system decide y la persona aprueba.',
  }[L];
  const lineas = contratos.map((c) => `- [${c.name}](contracts/${c.name}.json): ${c.purpose[L]}`).join('\n');
  return `# ${config.name}\n\n> ${intro}\n\n- [DESIGN.md](DESIGN.md)\n- [catalog.json](catalog.json)\n- [ds.json](ds.json)\n- [AGENTS.md](AGENTS.md)\n\n## ${ROTULOS[L].piezas}\n\n${lineas}\n`;
}

/** Devuelve { archivo: contenido } sin escribir nada. */
export function generar(raiz = RAIZ) {
  const config = leer(join(raiz, 'ds.config.json'));
  const tokens = leerTokens(raiz);
  const contratos = leerContratos(raiz);
  const funciones = leer(join(raiz, 'contracts/_functions.json'));
  const json = (o) => `${JSON.stringify(o, null, 2)}\n`;
  const catalogo = generarCatalogo(contratos, funciones, config);
  return {
    'react/tokens.css': generarCss(tokens, config.prefix),
    'react/types.ts': generarTipos(contratos),
    'catalog.json': json(catalogo),
    'ds.json': json({ ...config, tokens: { primitives: tokens.primitivos, semantic: tokens.roles, brands: Object.fromEntries(tokens.marcas.map((m) => [m.id, m.tokens])) }, components: contratos.map(({ $schema, ...c }) => c) }),
    'DESIGN.md': generarDesign(contratos, tokens, config),
    'llms.txt': generarLlms(contratos, config),
  };
}

export function escribir(raiz = RAIZ) {
  const salida = generar(raiz);
  for (const [archivo, contenido] of Object.entries(salida)) writeFileSync(join(raiz, archivo), contenido);
  console.log(`Generados: ${Object.keys(salida).join(', ')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) escribir();
