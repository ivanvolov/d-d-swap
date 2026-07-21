# Trading Tools — skills that make your AI agent a trader

Step 3 of the main tutorial (`../starter/` → `../final/`) used a skill to wire the Trading API **into a frontend**. This is the other half of Uniswap AI Skills: skills that give the **AI agent itself** the ability to run **trading strategies** on Uniswap — no UI, no custom integration.

These are **agent skills**, not app features. You don't add them to the D&D frontend. You install them and then *prompt* your assistant to run a strategy.

---

## The three Trading Tools

All three ship in the same `uniswap/uniswap-ai` package (built for Robinhood Chain, working across any chain Uniswap Skills support):

- **`dca-bot`** — schedule recurring buys (dollar-cost averaging).
- **`index-bot`** — build and rebalance a weighted basket of tokens.
- **`copy-trade`** — mirror a target wallet's trades, with your own guardrails.

## Install (one line, whole package)

```bash
npx skills add Uniswap/uniswap-ai
```

## Try it

Once installed, you talk to your assistant in plain language and it drives the Trading API for you. Example prompts:

```text
Using the dca-bot skill, set up a recurring daily buy of ETH using 50 USDC per day.
Explain the schedule and show me the strategy config before executing anything.
```

```text
Using the index-bot skill, build a basket that's 50% ETH / 30% WBTC / 20% UNI and
tell me how it would rebalance.
```

The idea: in the frontend tutorial a skill wrote code into your app. Here the skill hands your AI agent a **strategy** and the ability to execute it against Uniswap. Same package, same one-line install — this is the "agentic finance" direction: give an agent a wallet and let it trade.

## Trying it without funds

You don't need to fire a real strategy with real funds to see how this works. Ask the assistant to **plan and show the config, or the first order it *would* place**, and stop before broadcasting. The skill's own `SKILL.md` (installed by the command above) is the source of truth for exact config fields, scheduling, and any dry-run flags.

---

## Why it matters

One package (`uniswap/uniswap-ai`), two very different powers: **integrate swaps into an app** *and* **turn an agent into a trader** — each a single `npx skills add …` away.
