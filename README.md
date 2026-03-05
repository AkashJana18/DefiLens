# DefiLens

DefiLens is a mobile DeFi analytics application for the Solana ecosystem.  
It helps users understand their portfolio through insights rather than raw blockchain data.

The app indexes wallet assets using public addresses and provides a clear view of holdings, protocol exposure, and portfolio health without requiring wallet connection or transaction permissions.

DefiLens focuses on **read-only analytics**, allowing users to safely track portfolios, monitor positions, and discover optimization opportunities across Solana DeFi protocols.

---

## Features

- Watch-only wallet tracking using public addresses
- Portfolio asset indexing via Helius DAS API
- Token holdings and SOL balance overview
- Protocol exposure insights
- Portfolio health scoring (planned)
- Yield optimization insights (planned)

---

## Tech Stack

- Expo
- React Native
- TypeScript
- Uniwind
- Zustand
- React Query
- Solana Web3.js
- Helius API

---

## Project Structure

```

src/
├─ components/
├─ screens/
├─ hooks/
├─ store/
├─ services/
└─ utils/

```

---

## Development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm start
```

Run on device:

```bash
pnpm android
pnpm ios
```

---

## Architecture

DefiLens follows a simple data pipeline:

```
Wallet Address
      ↓
Asset Indexing (Helius)
      ↓
Portfolio Normalization
      ↓
State Management (Zustand)
      ↓
UI Rendering
```

Future analytics layers will extend this pipeline to include:

- price aggregation
- DeFi protocol detection
- portfolio health scoring
- opportunity analysis

---

## Roadmap

- USD portfolio valuation using Jupiter price feeds
- DeFi protocol position detection
- portfolio health score
- yield opportunity engine
- portfolio risk alerts
- multi-wallet portfolio aggregation

---

## Security

DefiLens is a **read-only analytics tool**.

- No private keys stored
- No transaction signing
- No custody of funds

Users can track wallets safely using public addresses.
