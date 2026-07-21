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

### 2. Get an API key
Create one at [developers.uniswap.org/dashboard](https://developers.uniswap.org/dashboard), copy `starter/.env.example` to `starter/.env`, and set `VITE_UNISWAP_API_KEY`.

### 3. Install the skill
From inside `starter/`:

```bash
npx skills add uniswap/uniswap-ai --skill swap-integration
```

When prompted, pick your agent and choose **Global** scope. It installs to `~/.agents/skills/swap-integration/SKILL.md`.

### 4. Give your AI assistant one prompt
Open `starter/` in Claude Code (or Cursor) and paste:

```text
Read and follow ~/.agents/skills/swap-integration/SKILL.md to integrate the Uniswap Trading API
into this Vite + React + wagmi app. Wire it into the existing SwapWidget and useSwap hook, add the
dev proxy so the browser can call the API, and keep demo mode working. Also remove the placeholder
"live quotes and swaps are not wired" banner in App.tsx (and any other stale "not wired" template
copy) so the UI reflects that live swaps are now active. My VITE_UNISWAP_API_KEY is already in
.env — don't ask me to paste it.
```

The skill file already contains the full flow (quote, approval, swap, headers, proxy, supported chains), so the assistant reads it and applies it to this codebase. When it finishes, your `starter/` looks like `final/`. Details in [`starter/docs/swap-integration.md`](starter/docs/swap-integration.md).

### 5. Go agentic with Trading Tools
The `uniswap-ai` marketplace also ships plugins that make the assistant itself a trader (`dca-bot`, `index-bot`, `copy-trade`). These install as Claude Code **plugins**, not `npx skills add`:

```text
/plugin marketplace add Uniswap/uniswap-ai
/plugin install uniswap-trading-tools
```

Then prompt, e.g. *"using the dca-bot skill, set up a daily DCA of 10 USDG into ETH on Robinhood Chain, confirm mode."* The assistant executes a **strategy** against the Trading API rather than a single swap. Full steps in [`trading-tools/README.md`](trading-tools/README.md).

---

## Running without funds

**Demo mode is built into the frontend** (a toggle in the header, and the swapper defaults to a well-known address). In demo mode the swap returns a **fake transaction hash**, so you can try the entire class → swap → D20 → confirm flow **with no wallet and no real funds.**

- **`starter/` in demo mode** — fully offline: local fake quotes and a fake swap. No API key needed.
- **`final/` in demo mode** — **real** live quotes from the Trading API (needs `VITE_UNISWAP_API_KEY` in `final/.env`) plus a fake swap execution, so you can see real prices without sending a transaction.

---

## Make targets

- `make starter` / `make final` — run each app (ports 5173 / 5174)
- `make install` — install deps for both
- `make build` — production build of both
- `make clean` — remove `node_modules` and `dist` from both
