# AGENTS.md

A white-label design system. The source of truth is JSON: `tokens/` and `contracts/`. Everything an agent or a product reads is generated from there. This file says where to look; it never copies lists.

## Where things are

| You need | Read |
|---|---|
| Which pieces exist | `llms.txt` |
| How to use one piece: props, when to use it, when not, accessibility | `contracts/<Piece>.json` |
| Roles, tokens and criteria in one place | `DESIGN.md` |
| What a product agent may ask for, and the shape of its message | `catalog.json` |
| The code of a piece | `react/<Piece>.tsx`, with its types in `react/types.ts` |
| How a message becomes interface | `genui/validate.ts`, then `genui/Renderer.tsx` |
| A full example with data, questions and answers | `examples/bikes.ts` |
| Name, prefix, language and catalog id | `ds.config.json` |

## Rules

- Never edit generated files: `react/tokens.css`, `react/types.ts`, `catalog.json`, `ds.json`, `DESIGN.md`, `llms.txt`. Change the JSON and run `npm run build`.
- Use the pieces that exist. If none fits, say so and propose a new contract. Do not invent a piece inside a product.
- Name roles, not colors: `action-primary`, `text-secondary`. No hex values, sizes or durations outside `tokens/`.
- A brand only replaces primitives, in `tokens/brands/`. Roles stay the same.
- Motion uses the four roles: `feedback`, `enter`, `exit`, `layout`. Reduced motion is already solved in the tokens.
- Figures come from the data, through a path. An agent never types a number into a message.
- An agent proposes changes with `Proposal`. The app registers each one in `proposals`, shows that record and applies it only after the person approves.
- Waiting, reasoning and errors belong to the app and come from real events.
- What a person types is always shown as text, never as markup.

## Add or change a piece

1. Edit or create `contracts/<Piece>.json`; `contract.schema.json` has the shape.
2. Write `react/<Piece>.tsx`, export it from `react/index.ts`, and style it in `react/ds.css` with variables only.
3. If the agent can ask for it, add it to `genui/Renderer.tsx`.
4. Run `npm run build` and `npm run check`. Both must finish without errors.
