import { useState, useCallback, useRef } from 'react'
import { useAccount } from 'wagmi'
import type { Token } from '../config/tokens'
import { parseTokenAmount } from '../config/tokens'
import { useDemo } from '../config/demo'

const INTEGRATION_DOC =
  'See docs/swap-integration.md — then run: npx skills add uniswap/uniswap-ai --skill swap-integration'

/** Demo-only rough rate for display (not a real market price). */
const DEMO_FAKE_RATE = 2000

interface QuoteResult {
  quote: {
    input: { token: string; amount: string }
    output: { token: string; amount: string }
    gasFee: string
    gasFeeUSD: string
  }
  routing: string
}

interface SwapState {
  quoteResponse: Record<string, unknown> | null
  quoteResult: QuoteResult | null
  loading: boolean
  swapping: boolean
  error: string | null
  txHash: string | null
}

function buildDemoQuote(
  tokenIn: Token,
  tokenOut: Token,
  amount: string,
  tradeType: 'EXACT_INPUT' | 'EXACT_OUTPUT',
): { quoteResult: QuoteResult; quoteResponse: Record<string, unknown> } {
  let rawIn: string
  let rawOut: string

  if (tradeType === 'EXACT_INPUT') {
    rawIn = parseTokenAmount(amount, tokenIn.decimals)
    const outHuman = parseFloat(amount) * DEMO_FAKE_RATE
    rawOut = parseTokenAmount(outHuman.toFixed(12), tokenOut.decimals)
  } else {
    rawOut = parseTokenAmount(amount, tokenOut.decimals)
    const inHuman = parseFloat(amount) / DEMO_FAKE_RATE
    rawIn = parseTokenAmount(inHuman.toFixed(12), tokenIn.decimals)
  }

  const quoteResult: QuoteResult = {
    quote: {
      input: { token: tokenIn.address, amount: rawIn },
      output: { token: tokenOut.address, amount: rawOut },
      gasFee: '21000',
      gasFeeUSD: '2.50',
    },
    routing: 'Demo (no real API)',
  }
  return { quoteResult, quoteResponse: {} }
}

export function useSwap() {
  const { address: walletAddress } = useAccount()
  const { isDemoMode, demoAddress } = useDemo()

  const demoRef = useRef(isDemoMode)
  demoRef.current = isDemoMode

  const address = isDemoMode ? demoAddress : walletAddress

  const [state, setState] = useState<SwapState>({
    quoteResponse: null,
    quoteResult: null,
    loading: false,
    swapping: false,
    error: null,
    txHash: null,
  })

  const getQuote = useCallback(
    async (tokenIn: Token, tokenOut: Token, amount: string, tradeType: 'EXACT_INPUT' | 'EXACT_OUTPUT' = 'EXACT_INPUT') => {
      if (!address || !amount || amount === '0') return

      setState((prev) => ({ ...prev, loading: true, error: null, quoteResult: null, quoteResponse: null }))

      if (demoRef.current) {
        try {
          const { quoteResult, quoteResponse } = buildDemoQuote(tokenIn, tokenOut, amount, tradeType)
          setState((prev) => ({
            ...prev,
            loading: false,
            quoteResponse,
            quoteResult,
          }))
        } catch (err) {
          setState((prev) => ({
            ...prev,
            loading: false,
            error: err instanceof Error ? err.message : 'Quote failed',
          }))
        }
        return
      }

      setState((prev) => ({
        ...prev,
        loading: false,
        error: `Quote unavailable. ${INTEGRATION_DOC}`,
      }))
    },
    [address],
  )

  const executeSwap = useCallback(
    async (tokenIn: Token, customSlippage?: number) => {
      if (demoRef.current) {
        setState((prev) => ({ ...prev, swapping: true, error: null }))
        await new Promise((resolve) => setTimeout(resolve, 1500))
        setState((prev) => ({
          ...prev,
          swapping: false,
          txHash: '0xdemo' + Math.random().toString(16).slice(2, 10) + '0000000000000000000000000000000000000000000000000000000000',
        }))
        return
      }

      void tokenIn
      void customSlippage

      setState((prev) => ({
        ...prev,
        error: `Swap unavailable. ${INTEGRATION_DOC}`,
      }))
    },
    [],
  )

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }))
  }, [])

  const clearTx = useCallback(() => {
    setState((prev) => ({ ...prev, txHash: null, quoteResponse: null, quoteResult: null }))
  }, [])

  return {
    ...state,
    getQuote,
    executeSwap,
    clearError,
    clearTx,
  }
}
