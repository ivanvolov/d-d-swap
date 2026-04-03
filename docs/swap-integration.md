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
