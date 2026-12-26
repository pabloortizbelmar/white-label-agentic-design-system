#!/usr/bin/env node
// Revisa que lo generado esté al día, que los contratos se sostengan entre sí y que los colores se puedan leer.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, generar, leerContratos } from './build.mjs';
import { leerTokens, medirContrastes } from './lib/tokens.mjs';

export function revisar(raiz = RAIZ) {
  const errores = [];
  for (const [archivo, contenido] of Object.entries(generar(raiz))) {
    const ruta = join(raiz, archivo);
    if (!existsSync(ruta) || readFileSync(ruta, 'utf8') !== contenido) errores.push(`${archivo} no está al día: corre npm run build`);
  }

  const contratos = leerContratos(raiz);
  const nombres = new Set(contratos.map((c) => c.name));
  for (const c of contratos) {
    if (!existsSync(join(raiz, 'react', `${c.name}.tsx`))) errores.push(`${c.name}: falta react/${c.name}.tsx`);
    for (const a of c.criteria.avoid) if (!nombres.has(a.instead)) errores.push(`${c.name}: «${a.instead}» no es una pieza`);
    for (const n of [...(c.composition?.allowedParents ?? []), ...(c.composition?.allowedChildren ?? [])]) {
      if (n !== 'Surface' && !nombres.has(n)) errores.push(`${c.name}: «${n}» no es una pieza`);
    }
  }

  for (const m of medirContrastes(leerTokens(raiz))) {
    if (m.valor < m.minimo) errores.push(`contraste ${m.marca}/${m.modo}: ${m.encima} sobre ${m.debajo} da ${m.valor.toFixed(2)} y necesita ${m.minimo}`);
  }

  // Fuera de los tokens no se escriben colores, y toda variable usada existe.
  const { prefix } = JSON.parse(readFileSync(join(raiz, 'ds.config.json'), 'utf8'));
  const definidas = new Set([...generar(raiz)['react/tokens.css'].matchAll(/^\s*(--[\w-]+):/gm)].map((x) => x[1]));
  const archivos = readdirSync(join(raiz, 'react')).filter((x) => /\.(css|tsx)$/.test(x) && x !== 'tokens.css')
    .map((f) => [f, readFileSync(join(raiz, 'react', f), 'utf8')]);
  // Las que una pieza define para sí misma (por ejemplo, el largo de una barra).
  const locales = new Set(archivos.flatMap(([, texto]) => [...texto.matchAll(/(--[\w-]+)['"]?\s*:/g)].map((x) => x[1])));
  for (const [f, texto] of archivos) {
    for (const [color] of texto.matchAll(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsl\(/gi)) errores.push(`react/${f}: color suelto «${color}»`);
    for (const [, v] of texto.matchAll(/var\((--[\w-]+)/g)) {
      if (!definidas.has(v) && !locales.has(v)) errores.push(`react/${f}: ${v} no existe (prefijo «${prefix}»)`);
    }
  }
  return errores;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errores = revisar();
  errores.forEach((e) => console.error(e));
  console.log(errores.length ? `${errores.length} problemas.` : 'Todo al día: generados, contratos, variables y contrastes.');
  process.exit(errores.length ? 1 : 0);
}
