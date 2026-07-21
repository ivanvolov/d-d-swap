# D&D Swap — STARTER (before the skill)

You are at the **start** of the demo. This is the full D&D Swap frontend, but with **no Uniswap Trading API wired in**. It runs in **demo mode**: fake quotes, a fake transaction hash — enough to show the UI end to end, but nothing hits a real exchange yet.

Your job in the demo: **run one skill and let your AI assistant build the real integration**, turning this folder into what you see in `../final/`.

---

## 1. Run the starter (demo mode)

```bash
npm install
npm run dev
```

Open the URL (usually `http://localhost:5173`), make sure **Demo mode** is on, and walk the flow: choose a class → enter an amount → **Embark** → roll the D20 → the swap "confirms" with a fake hash. No wallet, no funds, no API key required.

## 2. Add the Uniswap skill

```bash
npx skills add uniswap/uniswap-ai --skill swap-integration
```

## 3. Let the assistant wire the Trading API

Open this folder in Claude Code / Cursor and follow **[`docs/swap-integration.md`](docs/swap-integration.md)** — it has the exact prompts, the endpoints (`/quote`, `/check_approval`, `/swap`), the required headers, the Vite dev proxy, and where the API key goes. When the assistant finishes, this app has live routing and real swaps — matching `../final/`.

> Put your `VITE_UNISWAP_API_KEY` in a local `.env` (copy `.env.example`). Never paste the raw key into chat — just tell the assistant it's in `.env`.

---

## The game, briefly

A dungeon-themed swap where a **D20 roll sets your slippage** ("Dungeon Tax"):

- **Character select** — Rogue (one free reroll), Wizard (10% Wild Magic: reroll and take the worse), Paladin (roll never below 6).
- **Swap screen** — amount in, live quote out, slippage labeled "Dungeon Tax", **Embark** to roll.
- **The roll** — 1 = critical fail (5% slippage) … 20 = natural 20 (0.1% slippage). Class passives apply here.

*For fun and education. Not a secure trading tool — see the disclaimer in `../final/README.md`.*
