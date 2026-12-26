# White label - agentic design system

*En español: [README.md](README.md)*

An unbranded design system for products where an agent answers with interface. The agent composes, the design system decides, the person approves.

It has tokens, React pieces, one contract per piece and the layer that turns an agent's message into a screen. It is made to be copied into your project and changed.

## Start

You need React 19, `lucide-react` and a TypeScript project. The scripts use Node 20 or later and install nothing.

1. Copy this folder into your project, for example as `design-system/`. You can also fetch it with `npx degit pabloortizbelmar/white-label-agentic-design-system design-system`.
2. Install the icons: `npm install lucide-react`.
3. Import the styles once and use the pieces:

```tsx
import './design-system/react/tokens.css';
import './design-system/react/ds.css';
import { Button, LocaleProvider } from './design-system/react';

export function App() {
  return (
    <LocaleProvider locale="en">
      <main className="wl-page">
        <Button label="Save changes" onClick={() => {}} />
      </main>
    </LocaleProvider>
  );
}
```

The starting typeface is Hanken Grotesk, which is not included. If you don't load it, the system font is used.

## Make it yours

- **Name and prefix:** `npm run rename -- ac --name "Acme design system"` changes the prefix of classes, variables and attributes, and generates everything again.
- **Color, type and corners:** edit `tokens/primitives.json`, or add a file to `tokens/brands/` starting from `moss.json`. Then run `npm run build`.
- **Use a brand:** `data-wl-brand="moss"` on any container. `base` goes back to the starting one.
- **Light or dark:** follows the system. To fix it, `data-wl-mode="light"` or `"dark"`.
- **Catalog id:** change `catalogId` in `ds.config.json` to an address of yours.

`npm run check` tells you if a variable doesn't exist, a generated file is out of date or a color pair misses its minimum contrast.

## Connect an agent

1. Give your model `catalog.json`: it says which pieces it can ask for and in what shape. It follows A2UI 1.0, Google's open protocol.
2. Check what it answers and draw it:

```tsx
import catalog from './design-system/catalog.json';
import { GenUI, issuesForModel, validateMessage, type Catalog } from './design-system/genui';

const review = validateMessage(catalog as unknown as Catalog, message, 'en');
if (review.blocked) askAgain(issuesForModel(review));

<GenUI catalog={catalog as unknown as Catalog} message={message} locale="en" fallback={answerInWords} proposals={proposals} onAction={handle} />
```

3. A data change arrives as a proposal. Your app registers it first in `proposals`, by `proposalId`, and the message only cites it: the screen shows what was registered, and a proposal without a record cannot be approved. On approval, apply that same version, check permissions on your server and that the data has not changed, and keep the state in `proposalStates`.

If one piece is wrong, only that one is replaced and the rest is shown. `examples/bikes.ts` has a full case with made-up data and no model.

## What's missing

- The model and the server are not included: your product brings them.
- The catalog was checked with a JSON Schema validator, not yet with the official A2UI SDK.
- The pieces have their own texts in Spanish and English. Add another language in `react/locale.tsx`.

## License

MIT, in `LICENSE`. The conversation pieces start from ideas by Kokonut UI, also MIT: keep `LICENSE-kokonutui.txt`.

Made by Pablo Ortiz Belmar, product designer.
