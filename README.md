# D&D Swap

A dungeon-themed swap interface that uses a D20 roll to set your slippage. Built with React, TypeScript, and Vite. Swap between two tokens (e.g. ETH ↔ USDC) with a dice roll instead of a static “Dungeon Tax.”

**Live Uniswap quotes and swaps are not included by default.** Use **demo mode** for fake quotes, or follow **[docs/swap-integration.md](docs/swap-integration.md)** to add the Uniswap Trading API with the `swap-integration` skill.

---

> **Read the mechanics below before swapping.** Bad D20 rolls set high slippage (up to 5%) — you can get much less output than you expect, or lose a significant chunk of your swap. Use at your own risk.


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

- Standard swap UI: amount in, amount out (live quote when API is integrated), confirm.
- Styled with dungeon/parchment theme.
- Slippage is labeled **"Dungeon Tax."**
- Click **"Embark"** to go to the roll screen — the swap is **not** executed until after the roll.

### Screen 3 — The roll

1. A D20 is rolled (1–20, random) and shown with a short animation.
2. A result banner appears based on the roll.
3. Slippage sent to the swap layer is chosen from this table:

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
6. After you confirm the roll (and any reroll), the swap runs with the chosen slippage (demo: simulated; with API: on-chain).

---

## Add live Uniswap swaps

See **[docs/swap-integration.md](docs/swap-integration.md)** for:

- How to get a **Uniswap Trading API key** ([developer portal](https://developers.uniswap.org/dashboard))
- The **`npx skills add uniswap/uniswap-ai --skill swap-integration`** command
- **Example prompts** for Claude Code / Cursor (copy-paste) and **Claude Code** setup (`.claude/skills/` vs `@` the skill file)

---

## Launch

### Prerequisites

- Node.js 18+
- npm or pnpm

### Setup

1. **Clone and install**

   ```bash
   git clone <repo-url>
   cd d-d-swap
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env` and set `VITE_WC_PROJECT_ID` if you use WalletConnect (optional). Add Uniswap API variables after following `docs/swap-integration.md`.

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

Use at your own risk. Slippage is set by a random D20 roll; bad rolls use 3–5% slippage, so you can get far less output (or lose a large part of the swap). MEV bots can also exploit high-slippage txs. Don't use with funds you can't afford to lose. *Rogue, Wizard, and Paladin = in-game classes only.* For fun and education, not a secure trading tool.

---

## Stack

- React 19, TypeScript, Vite
- wagmi, viem, TanStack Query
- Optional: WalletConnect / Reown for wallet connection
- Optional: Uniswap Trading API (via `docs/swap-integration.md` + skill)
