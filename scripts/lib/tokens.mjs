// Lee los tokens (formato DTCG), resuelve los alias y mide contrastes. Sin dependencias.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const leer = (ruta) => JSON.parse(readFileSync(ruta, 'utf8'));

export function leerTokens(raiz) {
  const carpeta = join(raiz, 'tokens/brands');
  const marcas = readdirSync(carpeta).filter((f) => f.endsWith('.json')).sort()
    .map((f) => ({ id: f.replace('.json', ''), tokens: leer(join(carpeta, f)) }));
  return { primitivos: leer(join(raiz, 'tokens/primitives.json')), roles: leer(join(raiz, 'tokens/semantic.json')), marcas };
}

/** Recorre un árbol DTCG y devuelve [{ ruta, tipo, valor, oscuro, descripcion }]. */
export function aplanar(nodo, ruta = [], tipo) {
  const suTipo = nodo.$type ?? tipo;
  if ('$value' in nodo) {
    return [{ ruta, tipo: suTipo, valor: nodo.$value, oscuro: nodo.$extensions?.mode?.dark, descripcion: nodo.$description }];
  }
  return Object.entries(nodo).filter(([k]) => !k.startsWith('$')).flatMap(([k, v]) => aplanar(v, [...ruta, k], suTipo));
}

const buscar = (arbol, ruta) => ruta.reduce((n, k) => n?.[k], arbol);

/** Resuelve «{color.brand.700}» en la marca pedida; sin marca, en los primitivos de base. */
export function resolver({ primitivos, marcas }, alias, marca) {
  const ruta = alias.slice(1, -1).split('.');
  const propios = marcas.find((m) => m.id === marca)?.tokens;
  const token = buscar(propios, ruta) ?? buscar(primitivos, ruta);
  if (!token || !('$value' in token)) throw new Error(`El alias ${alias} no apunta a ningún primitivo`);
  return token.$value;
}

export function colorDeRol(tokens, rol, marca, modo) {
  const nodo = buscar(tokens.roles.color, rol.split('.'));
  if (!nodo) throw new Error(`No existe el rol ${rol}`);
  const alias = modo === 'dark' ? nodo.$extensions.mode.dark : nodo.$value;
  return resolver(tokens, alias, marca).hex;
}

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a, b) {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/** Pares que se usan juntos en las piezas: [encima, debajo, mínimo WCAG]. */
export const PARES = [
  ['text.primary', 'surface.page', 4.5], ['text.primary', 'surface.card', 4.5], ['text.primary', 'surface.soft', 4.5],
  ['text.secondary', 'surface.page', 4.5], ['text.secondary', 'surface.card', 4.5], ['text.secondary', 'surface.soft', 4.5],
  ['text.on-brand', 'brand.solid', 4.5], ['text.on-brand', 'brand.hover', 4.5],
  ['brand.on-soft', 'brand.soft', 4.5], ['brand.solid', 'surface.page', 4.5], ['brand.solid', 'surface.card', 4.5],
  ['text.on-danger', 'error.text', 4.5],
  ...['success', 'warning', 'error'].flatMap((t) => [[`${t}.text`, `${t}.soft`, 4.5], [`${t}.text`, 'surface.card', 4.5], [`${t}.text`, 'surface.page', 4.5]]),
  ['line.control', 'surface.page', 3], ['line.control', 'surface.card', 3], ['line.control', 'surface.soft', 3],
  ['focus', 'surface.page', 3], ['focus', 'surface.card', 3], ['focus', 'surface.soft', 3],
];

export function medirContrastes(tokens) {
  const marcas = [undefined, ...tokens.marcas.map((m) => m.id)];
  return marcas.flatMap((marca) => ['light', 'dark'].flatMap((modo) => PARES.map(([encima, debajo, minimo]) => {
    const a = colorDeRol(tokens, encima, marca, modo);
    const b = colorDeRol(tokens, debajo, marca, modo);
    return { marca: marca ?? 'default', modo, encima, debajo, minimo, valor: contraste(a, b) };
  })));
}
