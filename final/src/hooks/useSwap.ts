import { useState, useCallback, useRef } from 'react'
import { useAccount } from 'wagmi'
import { getWalletClient, getPublicClient, switchChain } from '@wagmi/core'
import type { Token } from '../config/tokens'
import { parseTokenAmount } from '../config/tokens'
import { useDemo } from '../config/demo'
import { config } from '../config/wagmi'

// Proxied through Vite to bypass CORS (browser can't call the API directly
// because the preflight OPTIONS request gets blocked). The proxy relays to
// https://beta.trade-api.gateway.uniswap.org/v1 — see vite.config.ts.
const API_URL = '/uniswap-api'
const API_KEY = import.meta.env.VITE_UNISWAP_API_KEY || ''

const API_HEADERS = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
  'x-universal-router-version': '2.0',
} as const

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

async function fetchWithRetry(url: string, init: RequestInit, maxRetries = 3): Promise<Response> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, init)
    if (response.status !== 429 && response.status < 500) return response
    if (attempt === maxRetries) throw new Error(`Failed after ${maxRetries} retries`)
    const delay = Math.min(200 * Math.pow(2, attempt) + Math.random() * 100, 10000)
    await new Promise((resolve) => setTimeout(resolve, delay))
  }
  throw new Error('Unreachable')
}

export function useSwap() {
  const { address: walletAddress } = useAccount()
  const { isDemoMode, demoAddress } = useDemo()

  // Use refs so async callbacks always read the latest values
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

  // Keep a ref to the latest state for use inside callbacks
  const stateRef = useRef(state)
  stateRef.current = state

  const walletAddressRef = useRef(walletAddress)
  walletAddressRef.current = walletAddress

  const getQuote = useCallback(
    async (tokenIn: Token, tokenOut: Token, amount: string, tradeType: 'EXACT_INPUT' | 'EXACT_OUTPUT' = 'EXACT_INPUT') => {
      if (!address || !amount || amount === '0') return

      setState((prev) => ({ ...prev, loading: true, error: null, quoteResult: null, quoteResponse: null }))

      try {
        const amountToken = tradeType === 'EXACT_INPUT' ? tokenIn : tokenOut
        const rawAmount = parseTokenAmount(amount, amountToken.decimals)

        const response = await fetchWithRetry(`${API_URL}/quote`, {
          method: 'POST',
          headers: API_HEADERS,
          body: JSON.stringify({
            swapper: address,
            tokenIn: tokenIn.address,
            tokenOut: tokenOut.address,
            tokenInChainId: String(tokenIn.chainId),
            tokenOutChainId: String(tokenOut.chainId),
            amount: rawAmount,
            type: tradeType,
            routingPreference: 'BEST_PRICE',
            autoSlippage: 'DEFAULT',
            spreadOptimization: 'EXECUTION',
            urgency: 'urgent',
            permitAmount: 'FULL',
            generatePermitAsTransaction: false,
          }),
        })

        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.detail || data.errorCode || 'Failed to get quote')
        }

        setState((prev) => ({
          ...prev,
          loading: false,
          quoteResponse: data,
          quoteResult: data as QuoteResult,
        }))
      } catch (err) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : 'Quote failed',
        }))
      }
    },
    [address],
  )

  const executeSwap = useCallback(
    async (tokenIn: Token, customSlippage?: number) => {
      // Read latest values from refs to avoid stale closures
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

      const currentState = stateRef.current
      const currentWalletAddress = walletAddressRef.current

      if (!currentState.quoteResponse || !currentWalletAddress) {
        setState((prev) => ({
          ...prev,
          error: !currentState.quoteResponse ? 'No quote available. Please get a new quote.' : 'Wallet not connected.',
        }))
        return
      }

      setState((prev) => ({ ...prev, swapping: true, error: null, txHash: null }))

      try {
        // Ensure wallet is on the correct chain before swapping
        const chainId = tokenIn.chainId as (typeof config)['chains'][number]['id']
        await switchChain(config, { chainId })

        // Fetch wallet client on-demand (more reliable than the hook which can be undefined)
        const currentWalletClient = await getWalletClient(config, { chainId })
        const currentPublicClient = getPublicClient(config, { chainId })

        if (!currentWalletClient || !currentPublicClient) {
          throw new Error('Could not connect to wallet. Try reconnecting.')
        }
        // Step 1: Check approval for ERC20 tokens
        const ETH_ADDRESS = '0x0000000000000000000000000000000000000000'
        if (tokenIn.address !== ETH_ADDRESS) {
          const approvalRes = await fetchWithRetry(`${API_URL}/check_approval`, {
            method: 'POST',
            headers: API_HEADERS,
            body: JSON.stringify({
              walletAddress: currentWalletAddress,
              token: tokenIn.address,
              amount: currentState.quoteResult?.quote.input.amount,
              chainId: tokenIn.chainId,
            }),
          })

          const approvalData = await approvalRes.json()

          if (approvalData.approval) {
            const hash = await currentWalletClient.sendTransaction({
              to: approvalData.approval.to as `0x${string}`,
              data: approvalData.approval.data as `0x${string}`,
              value: BigInt(approvalData.approval.value || '0'),
            })
            await currentPublicClient.waitForTransactionReceipt({ hash })
          }
        }

        // Step 2: Prepare swap request - spread quote, strip null fields
        const { permitData, ...cleanQuote } = currentState.quoteResponse
        const swapRequest: Record<string, unknown> = { ...cleanQuote }

        if (permitData && typeof permitData === 'object') {
          swapRequest.permitData = permitData
        }

        // Add custom slippage tolerance if provided (as decimal, e.g., 0.05 for 5%)
        if (customSlippage !== undefined) {
          swapRequest.slippageTolerance = customSlippage / 100
        }

        // Step 3: Get swap transaction
        const swapRes = await fetchWithRetry(`${API_URL}/swap`, {
          method: 'POST',
          headers: API_HEADERS,
          body: JSON.stringify(swapRequest),
        })

        const swapData = await swapRes.json()
        if (!swapRes.ok) {
          throw new Error(swapData.detail || 'Swap request failed')
        }

        // Validate before broadcasting
        if (!swapData.swap?.data || swapData.swap.data === '' || swapData.swap.data === '0x') {
          throw new Error('Empty swap data - quote may have expired. Please refresh!')
        }

        // Step 4: Send transaction
        const hash = await currentWalletClient.sendTransaction({
          to: swapData.swap.to as `0x${string}`,
          data: swapData.swap.data as `0x${string}`,
          value: BigInt(swapData.swap.value || '0'),
        })

        setState((prev) => ({ ...prev, swapping: false, txHash: hash }))
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Swap failed'
        const isUserRejection = /user rejected|user denied|user cancelled/i.test(message)
        setState((prev) => ({
          ...prev,
          swapping: false,
          error: isUserRejection ? 'Looks like you got cold ears! Maybe next time.' : message,
        }))
      }
    },
    // No deps needed — all values read from refs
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
