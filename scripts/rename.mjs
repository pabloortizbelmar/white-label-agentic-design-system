// Cambia el prefijo de clases, variables y atributos, y vuelve a generar todo.
// Uso: npm run rename -- <prefijo> [--name "Nombre del design system"]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, escribir } from './build.mjs';

const [nuevo, ...resto] = process.argv.slice(2);
const nombre = resto[0] === '--name' ? resto[1] : undefined;
if (!/^[a-z][a-z0-9]{1,9}$/.test(nuevo ?? '') || (resto.length && !nombre)) {
  console.error('Uso: npm run rename -- <prefijo> [--name "Nombre"]. El prefijo va de 2 a 10 letras minúsculas o números y parte con una letra.');
  process.exit(1);
}

const rutaConfig = join(RAIZ, 'ds.config.json');
const config = JSON.parse(readFileSync(rutaConfig, 'utf8'));
const viejo = new RegExp(`(?<![a-zA-Z0-9])${config.prefix}-`, 'g');
const archivos = [
  ...['react', 'genui'].flatMap((d) => readdirSync(join(RAIZ, d)).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => join(d, f))),
  'README.md', 'README.en.md',
];
let cambios = 0;
for (const f of archivos) {
  const texto = readFileSync(join(RAIZ, f), 'utf8');
  const otro = texto.replace(viejo, `${nuevo}-`);
  if (otro !== texto) { writeFileSync(join(RAIZ, f), otro); cambios++; }
}
writeFileSync(rutaConfig, `${JSON.stringify({ ...config, name: nombre ?? config.name, prefix: nuevo }, null, 2)}\n`);
console.log(`${cambios} archivos pasaron de ${config.prefix}- a ${nuevo}-.`);
escribir();
