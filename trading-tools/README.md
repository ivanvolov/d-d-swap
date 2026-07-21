# Trading Tools — skills that make your AI agent a trader

Step 4 of the main tutorial (`../starter/` → `../final/`) used a skill to wire the Trading API **into a frontend**. This is the other half of Uniswap AI Skills: skills that give the **AI agent itself** the ability to run **trading strategies** on Uniswap.

These are **agent skills, not app features.** You don't add them to the D&D frontend. They run in any working directory, keep their own JSON state file, and delegate every swap to the same Trading API flow from `swap-integration`.

---

## The three Trading Tools

All ship in the `uniswap-trading-tools` plugin:

- **`dca-bot`** — dollar-cost-average a fixed amount into a token on a schedule, optionally gated on a price condition.
- **`index-bot`** — build a weighted basket, buy it in one pass, and rebalance on a cadence.
- **`copy-trade`** — mirror a target wallet's trades, bounded by guardrails.

Each is a thin strategy layer: it owns cadence, guardrails, and state, and hands execution to `swap-integration` + `viem-integration`. It never reimplements swap logic.

## Install (Claude Code plugins)

These are plugins, **not** `npx skills add`. From inside Claude Code:

```text
/plugin marketplace add Uniswap/uniswap-ai
/plugin install uniswap-trading-tools
/plugin install uniswap-trading      # swap-integration (prerequisite)
/plugin install uniswap-viem         # viem-integration (prerequisite)
```

Installing as plugins registers the skills properly, so the assistant finds them by name.

## Target chain

The tools read a **target-chain template** for chain id, contract addresses, and the tradable token list. The bundled reference template is **Robinhood Chain (chainId 4663)** — the Trading API is live there, and the tradable set is ETH / USDG / WETH.

## Try it

Copy `.env.example` to `.env` and fill in your Uniswap API key + agent wallet (see below), then prompt:

```text
Using the dca-bot skill, set up a daily DCA of 0.01 ETH into WETH on Robinhood Chain (chainId 4663),
confirm mode. The API key and agent wallet are already in .env — use them, don't ask. Guardrails:
0.01 ETH per-run and per-day caps. Pull the first Trading API quote and stop at the confirmation
gate — don't broadcast.
```

The assistant resolves tokens from the template, builds the strategy, pulls a live quote, and pauses for approval — end to end in ~20s.

## Trying it without funds

The default **`confirm` mode** asks you to approve before every broadcast. To see the whole flow at zero cost, run a strategy and **decline at the confirmation gate** — you still get the plan, the state file, and a real quote, but nothing is sent. (Autonomous mode is the opposite end: it requires a spend cap, a token allowlist, a dry-run, and a kill switch before it will act unattended.)

---

## Why it matters

Uniswap's AI skills cover two very different powers: **integrate swaps into an app** (the `swap-integration` skill) *and* **turn an agent into a trader** (the trading-tools plugins). Same Trading API underneath, strategy layered on top.
