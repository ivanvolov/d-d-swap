# Add Uniswap swap integration to this frontend

This project ships **without** the Uniswap Trading API connected. **Demo mode** uses local fake quotes and a fake transaction hash so you can try the D20 + swap UI end to end.

To restore **live quotes** and **on-chain swaps**, you need a Uniswap API key and the **`swap-integration`** skill from [`uniswap/uniswap-ai`](https://github.com/Uniswap/uniswap-ai).

---

## 1. Get a Uniswap Trading API key

1. Open the **[Uniswap Developer Portal](https://developers.uniswap.org/dashboard)** and sign in (or create an account).
2. Create an **application** if you do not already have one.
3. Copy the **API key** shown for that app.

You will send this key on every request as the `x-api-key` header to the Trading API base URL:

`https://trade-api.gateway.uniswap.org/v1`

Official references:

- [Integration guide](https://api-docs.uniswap.org/guides/integration_guide)
- [API reference (quote, swap, approval)](https://api-docs.uniswap.org/)
- [Troubleshooting](https://api-docs.uniswap.org/guides/troubleshooting) (includes rate limits, headers, and common errors)

---

## 2. Install the `swap-integration` skill

From the **repository root**, run:

```bash
npx skills add uniswap/uniswap-ai --skill swap-integration
```

That installs the **`swap-integration`** skill so your AI assistant can wire up the Trading API (quotes, swap calldata, approval checks, env vars, and any proxy or CORS notes the skill documents).

Follow the skill’s own steps after install—it will point to the exact files and snippets to add or restore in this codebase.

---

## What prompt should I give? (Claude Code, Cursor, etc.)

**Attach or `@`** `.agents/skills/swap-integration/SKILL.md` (or `.claude/skills/swap-integration/SKILL.md` after you copy it), then use one of these:

**Full prompt (recommended):**

```text
Follow the swap-integration skill (SKILL.md) and integrate the Uniswap Trading API into this project.

Stack: Vite, React, wagmi, existing SwapWidget + useSwap hook.

Implement: POST /quote, /check_approval, /swap to trade-api.gateway.uniswap.org with x-api-key and x-universal-router-version: 2.0; add VITE_UNISWAP_API_KEY; dev proxy in vite.config.ts so the browser can call the API; keep demo mode working as-is.

I will add the API key to .env myself — do not ask me to paste the secret in chat.
```

**Short prompt (if the skill file is already in context):**

```text
Integrate Uniswap swaps per the swap-integration skill: restore real quotes and on-chain swaps in useSwap, env + Vite proxy, match the skill’s Trading API flow. My VITE_UNISWAP_API_KEY is in .env.
```

**One-liner (good enough for many models):**

```text
Use @.agents/skills/swap-integration/SKILL.md to add Uniswap Trading API integration to this app (quote, approval, swap, proxy, .env). Key is in .env.
```

The skill is also written to respond to phrases like *integrate Uniswap swaps*, *Trading API*, or *add swap functionality*—but pointing at **`SKILL.md`** gives the most reliable behavior.

---

## Using this skill in Claude Code

[Claude Code](https://code.claude.com/docs) can load **project skills** from `.claude/skills/<skill-name>/SKILL.md` (see [Extend Claude with skills](https://code.claude.com/docs/en/skills)). The `npx skills add …` command usually drops files under **`.agents/skills/swap-integration/`** in this repo, which Claude Code does **not** read automatically.

Pick one approach:

### Option A — Register the skill for Claude Code (recommended)

From the **repository root**, copy the installed skill into Claude’s project folder so it is discovered on each session:

```bash
mkdir -p .claude/skills
cp -R .agents/skills/swap-integration .claude/skills/swap-integration
```

If your install path differs, copy whatever folder contains `swap-integration/SKILL.md` into `.claude/skills/swap-integration/`.

Commit `.claude/skills/` if you want the team to share the same behavior.

### Option B — Invoke without copying

1. Open this project as the working directory in Claude Code.
2. In the prompt, **attach** or **`@`**-reference the file:  
   `.agents/skills/swap-integration/SKILL.md`  
   (or `.claude/skills/swap-integration/SKILL.md` after Option A).
3. Ask explicitly, for example: *“Follow `SKILL.md` and integrate the Uniswap Trading API into this Vite + wagmi app (quote, approval, swap, env, dev proxy).”*

### Optional: Uniswap viem plugin (from the skill)

The skill’s instructions mention extra viem/wagmi help via:

```bash
claude plugin add @uniswap/uniswap-viem
```

Run that in **Claude Code’s environment** if you want that plugin available while implementing swaps.

### API key in Claude Code

Put **`VITE_UNISWAP_API_KEY`** (or the variable name the skill specifies) in **`.env`** locally—do **not** paste the raw key into chat. Tell Claude Code only that the key is set in `.env` so the app can read it at build/dev time.

---

## 3. Configure environment variables

After the skill is applied, add your key to `.env` as instructed by the skill (often something like `VITE_UNISWAP_API_KEY` for a Vite app). Copy from `.env.example` if a variable was added there.

Restart the dev server after changing env:

```bash
npm run dev
```

---

## 4. Production / CORS note

Browsers cannot call the Trading API directly without a key and correct CORS behavior. Typical setups use:

- A **dev proxy** in `vite.config.ts`, and/or  
- **Server rewrites** on the host (e.g. Vercel) to forward `/uniswap-api` → `https://trade-api.gateway.uniswap.org/v1`.

The skill should spell out what to add for this repo.

---

## Endpoint cheat sheet

| Method | Path (under `/v1`) | Role |
|--------|--------------------|------|
| `POST` | `/quote` | Get a quote / route |
| `POST` | `/swap` | Build swap transaction data |
| `POST` | `/check_approval` | ERC-20 approval check |

All require `x-api-key` and JSON bodies as in the [official docs](https://api-docs.uniswap.org/).
