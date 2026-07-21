# D&D Swap — build a Uniswap app with AI Skills

Use a **Uniswap AI Skill** to wire the **Uniswap Trading API** (quotes, approvals, swaps) into a frontend — no reading API docs, no integration boilerplate.

*D&D Swap* is a dungeon-themed swap interface where a **D20 dice roll** sets your slippage ("Dungeon Tax"). You start with the UI and no trading engine. One `npx` command plus a prompt to your AI assistant adds the whole integration. Then the same package turns the assistant itself into a trading agent.

---

## Repo layout

- **`starter/`** — where you begin. The full D&D Swap UI running in **demo mode** with local fake quotes and a fake transaction — **no Trading API wired in.** Inside is `docs/swap-integration.md`, the instructions the skill follows. This is your starting point.
- **`final/`** — the same app with the Uniswap Trading API fully integrated (`/quote`, `/check_approval`, `/swap`). Use it as a reference for what a completed integration looks like.
- **`trading-tools/`** — the agentic side: how the same `uniswap/uniswap-ai` package gives an AI agent trading *strategies* (DCA, index, copy-trade), not just a one-off UI swap.

`starter/` and `final/` are two complete, independently runnable Vite apps.

---

## Quick start

```bash
make starter   # run the starter app on http://localhost:5173
make final     # run the finished reference on http://localhost:5174
```

(Or `cd starter && npm install && npm run dev`.) No API key or wallet is needed to explore the starter — see [Running without funds](#running-without-funds).

---

## Tutorial

### 1. Run the starter and explore the UI
Launch `starter/`, toggle **Demo mode**, and walk the flow: pick a class → enter an amount → **Embark** → roll the D20 → the swap confirms with a fake transaction hash. The UI works, but there's no real trading engine behind it yet.

```bash
make starter
```

### 2. Add the Uniswap skill
From inside `starter/`, install the skill that carries Uniswap's integration knowledge:

```bash
npx skills add uniswap/uniswap-ai --skill swap-integration
```

### 3. Let your AI assistant wire the Trading API
In Claude Code / Cursor, point at the skill and prompt it. The exact, tested prompts live in [`starter/docs/swap-integration.md`](starter/docs/swap-integration.md). The core one:

```text
Follow the swap-integration skill (SKILL.md) and integrate the Uniswap Trading API into this project.
Stack: Vite, React, wagmi, existing SwapWidget + useSwap hook.
Implement POST /quote, /check_approval, /swap to trade-api.gateway.uniswap.org with x-api-key
and x-universal-router-version: 2.0; add VITE_UNISWAP_API_KEY; add the dev proxy in vite.config.ts;
keep demo mode working. My API key is in .env — don't ask me to paste it in chat.
```

You never open the API reference by hand — the skill knows the endpoints, headers, the CORS proxy, and the approval step, and applies them to this exact codebase. When it finishes, your `starter/` looks like `final/`. Get an API key at [developers.uniswap.org/dashboard](https://developers.uniswap.org/dashboard) and put it in `starter/.env` (copy `.env.example`).

### 4. Go agentic with Trading Tools
The **same** package ships skills that make the assistant itself a trader. See [`trading-tools/README.md`](trading-tools/README.md):

```bash
npx skills add Uniswap/uniswap-ai
```

Then prompt, e.g. *"using the dca-bot skill, set up a recurring daily buy of ETH with USDC."* The assistant now executes a **strategy** against the Trading API rather than a single swap.

---

## Running without funds

**Demo mode is built into the frontend** (a toggle in the header, and the swapper defaults to a well-known address). In demo mode the swap returns a **fake transaction hash**, so you can try the entire class → swap → D20 → confirm flow **with no wallet and no real funds.**

- **`starter/` in demo mode** — fully offline: local fake quotes and a fake swap. No API key needed.
- **`final/` in demo mode** — **real** live quotes from the Trading API (needs `VITE_UNISWAP_API_KEY` in `final/.env`) plus a fake swap execution, so you can see real prices without sending a transaction.

---

## Background: what Uniswap ships here

- **Uniswap Trading API** — routing, liquidity aggregation, and best execution across v2/v3/v4 + UniswapX via 25+ market makers. Keys from the Developer Platform ([developers.uniswap.org/dashboard](https://developers.uniswap.org/dashboard)), docs at [api-docs.uniswap.org](https://api-docs.uniswap.org).
- **Uniswap AI Skills** (`uniswap/uniswap-ai`) — `swap-integration` (steps 2–3) plus the **Trading Tools**: `dca-bot`, `index-bot`, `copy-trade` (step 4). One install: `npx skills add uniswap/uniswap-ai`.

---

## Make targets

- `make starter` / `make final` — run each app (ports 5173 / 5174)
- `make install` — install deps for both
- `make build` — production build of both
- `make clean` — remove `node_modules` and `dist` from both

## Deployment note

To deploy `final/`, point your host's root directory at `final/` (the app no longer lives at the repo root).
