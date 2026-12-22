# Requirements

Polymarket Position Monitor is a responsive dark dashboard for non-custodial, read-only monitoring of Prediction Markets and Perps. Users manage multiple wallet addresses in browser-local storage; no private keys, signatures, trading, closing, or transfer execution are collected or implemented.

Prediction positions use the public Data API v2. Perps positions use the public unauthenticated Get Public Portfolio endpoint. Display available market/instrument, direction/outcome, quantity, entry/current price when provided, unrealized PnL, and update status. Missing API values remain explicitly unavailable rather than being guessed. Refresh is manual plus optional 30-second polling; request retries are bounded and rate limits are shown.

Transfer links lead to official Polymarket pages. Close actions lead to official event/market pages for predictions and the official perps trading page for contracts. Users perform any action themselves.

The app has Vercel-compatible Next.js configuration, local environment examples, and Chinese/English-facing instructions in README. No credentials are needed for public endpoints. If a future authenticated API is introduced, document its server-side environment variables, never expose them to client bundles, and never use them to sign or trade.
