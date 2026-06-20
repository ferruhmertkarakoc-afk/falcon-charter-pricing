# Falcon — Charter Pricing Tool (Phase 1)

Internal, frontend-only charter pricing calculator for FlyFalcon. Pick an aircraft and client
type, enter flight legs and trip costs, and read a live suggested selling price and gross margin.

No backend, database, login, external APIs, PDF export, or email — by design.

## Run locally

```bash
cd falcon-charter-pricing
npm install
npm run dev      # open the printed http://localhost:5173 URL
```

Other scripts:

```bash
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
```

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4.

## Where the pricing formulas live

All calculations are in **`src/lib/pricing.ts`** (`computeTotals`, `lineRevenue`,
`marginStatus`) — the single source of truth. Numeric / currency formatting and NaN-safety
helpers are in `src/lib/format.ts`.

## Built to extend (later phases)

The shapes in `src/types.ts` and the data in `src/constants.ts` (aircraft list, default state,
margin thresholds) are isolated so it's easy to later add: an aircraft database, an airport cost
database, quote history, PDF export, an approval workflow, and multi-currency support.
