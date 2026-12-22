# Architecture & Design

## Structure

- `app/page.tsx`: server-rendered application shell.
- `app/api/positions/route.ts`: validates address and requests official public APIs with timeout, bounded retry, and no secret dependency.
- `components/dashboard.tsx`: browser UI, local wallet list, selection, tab, and refresh cadence.
- `lib/polymarket.ts`: API contracts, schema normalization, defensive field mapping.
- `app/globals.css`: Tailwind v4 and custom dark terminal-style presentation.
- `public/manus-routes.json`: Preview route manifest.

## Design direction

Of three possibilities—exchange terminal (0.06), editorial research desk (0.04), and consumer fintech card stack (0.08)—choose a restrained exchange terminal inspired by market data dashboards, not a clone of the Polymarket interface.

- Design movement: compact, high-legibility market terminal.
- Core principles: data first; restrained color; zero custody; explicit provenance.
- Color: graphite surfaces, soft cool gray type, mint for positive values, coral for negative values, amber for caveats.
- Layout: narrow global rail, wide fluid workspace, horizontal metric band, table-like cards.
- Signature: micro grid, numeric badges, subtle live pulse.
- Interaction: immediate local selection; deliberate refresh; official links clearly labeled.
- Motion: short opacity/translate transitions; respect reduced motion.
- Typography: system sans for UI with tabular numerals.
- Brand essence: a calm, non-custodial Polymarket position cockpit; precise, clear, restrained.
- Voice: concise and transparent. “Read-only. Your keys stay yours.” “Trade actions always finish on Polymarket.”
- Wordmark: monospaced “P/” signal mark and compact label.
- Signature color: mint `#87f5c2`.

## Data contract

Prediction positions are read from `https://data-api.polymarket.com/v2/positions?user=<address>`. Perps portfolio is read anonymously from `https://api.perpetuals.polymarket.com/v1/info/portfolio?address=<address>`. Browser refresh polls every 30 seconds when enabled. APIs do not establish a public wallet-specific positions WebSocket subscription, so polling is the honest supported fallback; no fabricated WebSocket stream.
