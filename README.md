# D&D Swap

A dungeon-themed swap interface that uses a D20 roll to set your slippage. Built with React, TypeScript, Vite, and the Uniswap Trading API. Swap between two tokens (e.g. ETH ↔ USDC) with a dice roll instead of a static “Dungeon Tax.”

---

## Game rules

The app has three screens.

### Screen 1 — Character select

Choose one of three classes. Your choice is kept for the session.

| Class      | Passive rule |
|-----------|---------------|
| Rogue     | One free reroll per session (use it on the D20 screen). |
| Wizard    | 10% chance of a **Wild Magic** roll: reroll and take the **worse** result. |
| Paladin   | D20 result is never below 6 (floor of 6; no critical fails from the dice). |

### Screen 2 — Swap screen

- Standard swap UI: amount in, amount out (live quote), confirm.
- Styled with dungeon/parchment theme.
- Slippage is labeled **"Dungeon Tax."**
- Click **"Embark"** to go to the roll screen — the swap is **not** executed until after the roll.

### Screen 3 — The roll

1. A D20 is rolled (1–20, random) and shown with a short animation.
2. A result banner appears based on the roll.
3. Slippage sent to the swap API is chosen from this table:

| Roll   | Result                 | Slippage to API |
|--------|------------------------|-----------------|
| 1      | Critical fail — "A Goblin robbed you!" | 5%    |
| 2–5    | Bad omen               | 3%              |
| 6–10   | Uneventful journey     | 1% (default)    |
| 11–15  | Favorable winds        | 0.5%            |
| 16–19  | Swift & true           | 0.3%            |
| 20     | Natural 20 — "The gods smile upon you!" | 0.1% |

4. **Class passives** (Rogue reroll, Wizard Wild Magic, Paladin floor) are applied at this step.
5. **Rogue only:** a **"Reroll"** button appears if the free reroll is still available.
6. After you confirm the roll (and any reroll), the Uniswap swap runs with the chosen slippage.

---

## Launch

### Prerequisites

- Node.js 18+
- npm or pnpm

### Setup

1. **Clone and install**

   ```bash
   git clone <repo-url>
   cd xswap
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env` and fill in:

   - `VITE_UNISWAP_API_KEY` — get one at [Uniswap Developer](https://developer.uniswap.org/)
   - `VITE_WC_PROJECT_ID` (optional) — from [WalletConnect Cloud](https://cloud.walletconnect.com/)

3. **Run**

   ```bash
   npm run dev
   ```

   Open the URL shown (usually `http://localhost:5173`).

### Other commands

- `npm run build` — production build
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint


---

## Disclaimer

**Use at your own risk.** This is an experimental, game-style interface. Slippage is determined by a random D20 roll, not by you. Bad rolls (e.g. 1–5) use high slippage (3–5%), which can mean:

- **Worse execution** — you may get less output than in a normal UI.
- **MEV / front‑running** — bots can exploit visible high-slippage transactions.
- **Loss of funds** — in the worst case, a “rogue” (malicious actor) or bad market conditions can result in meaningful loss. Do not use with funds you cannot afford to lose.

The “Rogue” in the game is a character class, not a guarantee against real-world theft or exploitation. This project is for fun and education, not as a secure trading tool.

---

## Stack

- React 19, TypeScript, Vite
- Uniswap Trading API (two hardcoded tokens, e.g. ETH → USDC)
- wagmi, viem, TanStack Query
- Optional: WalletConnect for wallet connection
