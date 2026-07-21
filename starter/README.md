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

## 2. Get an API key

Create one at [developers.uniswap.org/dashboard](https://developers.uniswap.org/dashboard), copy `.env.example` to `.env`, and set `VITE_UNISWAP_API_KEY`. Never paste the raw key into chat — just tell the assistant it's in `.env`.

## 3. Install the skill

```bash
npx skills add uniswap/uniswap-ai --skill swap-integration
```

When prompted, pick your agent and choose **Global** scope. It installs to `~/.agents/skills/swap-integration/SKILL.md`.

## 4. Give the assistant one prompt

Open this folder in Claude Code (or Cursor) and paste:

```text
Read and follow ~/.agents/skills/swap-integration/SKILL.md to integrate the Uniswap Trading API
into this Vite + React + wagmi app. Wire it into the existing SwapWidget and useSwap hook, add the
dev proxy so the browser can call the API, and keep demo mode working. Also remove the placeholder
"live quotes and swaps are not wired" banner in App.tsx (and any other stale "not wired" template
copy) so the UI reflects that live swaps are now active. My VITE_UNISWAP_API_KEY is already in
.env — don't ask me to paste it.
```

When the assistant finishes, restart the dev server and this app has live routing and real swaps — matching `../final/`. Full details in **[`docs/swap-integration.md`](docs/swap-integration.md)**.

---

## The game, briefly

A dungeon-themed swap where a **D20 roll sets your slippage** ("Dungeon Tax"):

- **Character select** — Rogue (one free reroll), Wizard (10% Wild Magic: reroll and take the worse), Paladin (roll never below 6).
- **Swap screen** — amount in, live quote out, slippage labeled "Dungeon Tax", **Embark** to roll.
- **The roll** — 1 = critical fail (5% slippage) … 20 = natural 20 (0.1% slippage). Class passives apply here.

*For fun and education. Not a secure trading tool — see the disclaimer in `../final/README.md`.*
