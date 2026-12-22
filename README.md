# Polymarket Position Monitor

A non-custodial, read-only dashboard for Polymarket Prediction Markets and Perps. It reads public wallet data; it never asks for private keys, signs messages, submits trades, closes positions, or transfers funds.

## Features

- Track multiple wallet addresses in browser local storage, switch and remove them.
- Prediction Markets: official Data API v2 `GET /v2/positions?user={wallet}`.
- Perps: public, unauthenticated `GET /v1/info/portfolio?address={wallet}`.
- Manual refresh and optional 30-second polling. The public portfolio endpoint has no wallet-specific positions WebSocket documented, so polling is used rather than claiming a nonexistent stream.
- Close/trade links and fund-transfer entry point leave the app and open Polymarket.
- Responsive dark interface; API timeout and bounded retry behavior.

## Local setup

Requires Node.js 20+ and pnpm 10/11.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. Public endpoints require no key. Optional `POLYMARKET_DATA_API_BASE` and `POLYMARKET_PERPS_API_BASE` variables can override API hosts on the server. Do not add secrets or wallet private keys. `.env.local` is gitignored.

## Deploy to Vercel

1. Import `LeapTechLLC/polymarket_position` in Vercel.
2. Select Next.js; the included `vercel.json` specifies install/build commands and the API function timeout.
3. No environment variables are required for public API usage. If using endpoint overrides, set the two optional variables in Vercel Project Settings, never with a `NEXT_PUBLIC_` prefix.
4. Deploy. The application is entirely serverless; `/api/positions` proxies and normalizes public responses.

## Safety and data

Wallet addresses are saved in that browser's local storage and sent to this app's read-only API route to retrieve positions. No private key is requested, stored, or transmitted. Trading and transfers are not implemented. Any market-management links open the official Polymarket site, where the user acts independently. Perps response fields do not include a mark/current price, so none is fabricated.

## Troubleshooting

If Prediction Markets displays no positions, confirm that you entered the Polymarket proxy wallet address associated with the account. The dashboard handles the Data API v2 `{ data: [...] }` response and its `current_size`, `current_price`, and `unrealized_pnl` fields. If Perps reports “account not found”, check the public registration endpoint status in the dashboard. Perps requires the Perps account owner wallet address; this can differ from the prediction-market proxy wallet. Use the 0x address of the wallet connected to Polymarket, not a proxy wallet, market, or contract address. The dashboard checks registration using Polymarket’s public `/v1/info/registered` endpoint. Prediction Markets and Perps can legitimately resolve differently for a wallet.

## P&L and ROI

Prediction position ROI is displayed as percentage points from the Data API `percent_pnl` field (or unrealized P&L divided by cost basis when that field is unavailable). The summary ROI is total unrealized P&L divided by summed position cost basis. Perps position ROI uses the API `return_on_equity` ratio. If the underlying API does not provide a reliable denominator, the summary shows `ROI —` rather than inventing one.
