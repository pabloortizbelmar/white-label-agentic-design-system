# White label - agentic design system

*In English: [README.en.md](README.en.md)*

Un design system sin marca para productos donde un agente responde con interfaz. El agente compone, el design system decide y la persona aprueba.

Trae tokens, piezas de React, un contrato por pieza y la capa que convierte el mensaje de un agente en pantalla. Está hecho para copiarlo a tu proyecto y cambiarlo.

## Empezar

Necesitas React 19, `lucide-react` y un proyecto con TypeScript. Los scripts usan Node 20 o superior y no instalan nada.

1. Copia esta carpeta dentro de tu proyecto, por ejemplo como `design-system/`. También puedes bajarla con `npx degit pabloortizbelmar/white-label-agentic-design-system design-system`.
2. Instala los íconos: `npm install lucide-react`.
3. Importa los estilos una vez y usa las piezas:

```tsx
import './design-system/react/tokens.css';
import './design-system/react/ds.css';
import { Button, LocaleProvider } from './design-system/react';

export function App() {
  return (
    <LocaleProvider locale="es">
      <main className="wl-page">
        <Button label="Guardar cambios" onClick={() => {}} />
      </main>
    </LocaleProvider>
  );
}
```

La tipografía de partida es Hanken Grotesk y no viene incluida. Si no la cargas, se usa la del sistema.

## Ponerle tu marca

- **Nombre y prefijo:** `npm run rename -- ac --name "Acme design system"` cambia el prefijo de las clases, variables y atributos, y vuelve a generar todo.
- **Color, tipografía y curvas:** edita `tokens/primitives.json`, o suma un archivo en `tokens/brands/` copiando `moss.json`. Después corre `npm run build`.
- **Usar una marca:** `data-wl-brand="moss"` en cualquier contenedor. Con `base` vuelves a la de partida.
- **Claro u oscuro:** sigue al sistema. Para fijarlo, `data-wl-mode="light"` o `"dark"`.
- **Identificador del catálogo:** cambia `catalogId` en `ds.config.json` por una dirección tuya.

`npm run check` avisa si una variable no existe, si un archivo generado quedó atrás o si un par de colores no llega al contraste mínimo.

## Conectar un agente

1. Entrégale a tu modelo `catalog.json`: dice qué piezas puede pedir y con qué forma. Sigue la forma de A2UI 1.0, el protocolo abierto de Google.
2. Revisa lo que responde y dibújalo:

```tsx
import catalog from './design-system/catalog.json';
import { GenUI, issuesForModel, validateMessage, type Catalog } from './design-system/genui';

const revision = validateMessage(catalog as unknown as Catalog, mensaje, 'es');
if (revision.blocked) pedirDeNuevo(issuesForModel(revision));

<GenUI catalog={catalog as unknown as Catalog} message={mensaje} locale="es" fallback={respuestaEnTexto} proposals={propuestas} onAction={manejar} />
```

3. Un cambio de datos llega como propuesta. Tu app la registra primero en `proposals`, por `proposalId`, y el mensaje solo la cita: la pantalla muestra lo registrado, y una propuesta sin registro no se puede aprobar. Al aprobarse, aplica esa misma versión, revisa en tu servidor los permisos y que los datos no hayan cambiado, y guarda el estado en `proposalStates`.

Si una pieza viene mal, se reemplaza solo esa y el resto se muestra. `examples/bikes.ts` tiene un caso completo con datos inventados, sin modelo.

## Qué falta

- No incluye el modelo ni el servidor: eso lo pone tu producto.
- El catálogo se revisó con un validador de JSON Schema, todavía no con el SDK oficial de A2UI.
- Las piezas traen textos propios en español e inglés. Otro idioma se suma en `react/locale.tsx`.

## Licencia

MIT, en `LICENSE`. Las piezas de conversación parten de ideas de Kokonut UI, también MIT: conserva `LICENSE-kokonutui.txt`.

Hecho por Pablo Ortiz Belmar, diseñador de producto.
