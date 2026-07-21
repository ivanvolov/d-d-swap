import { useState, useEffect, useCallback } from 'react'
import { useAccount, useChainId } from 'wagmi'
import { POPULAR_TOKENS, formatTokenAmount, explorerTxUrl, type Token } from '../config/tokens'
import { TokenSelector } from './TokenSelector'
import { useSwap } from '../hooks/useSwap'
import { useTokenBalance } from '../hooks/useTokenBalance'
import { useDemo } from '../config/demo'
import type { CharacterClass } from './CharacterSelect'
import { D20RollModal } from './D20RollModal'

const DND_MESSAGES = [
  'Roll for success!',
  'Critical hit!',
  'Natural 20!',
  'Quest complete!',
  'Spell cast successfully!',
  'Magic in progress...',
  'Adventure awaits!',
  'Treasure acquired!',
]

function getRandomMessage() {
  return DND_MESSAGES[Math.floor(Math.random() * DND_MESSAGES.length)]
}

interface SwapWidgetProps {
  selectedCharacter: CharacterClass
}

export function SwapWidget({ selectedCharacter }: SwapWidgetProps) {
  const { isConnected: walletConnected } = useAccount()
  const { isDemoMode } = useDemo()
  const isConnected = walletConnected || isDemoMode
  const chainId = useChainId()

  const tokensForChain = POPULAR_TOKENS.filter((t) => t.chainId === chainId)
  const defaultTokenIn = tokensForChain[0] || POPULAR_TOKENS[0]
  const defaultTokenOut = tokensForChain[1] || POPULAR_TOKENS[1]

  const [tokenIn, setTokenIn] = useState<Token>(defaultTokenIn)
  const [tokenOut, setTokenOut] = useState<Token>(defaultTokenOut)
  const [amountIn, setAmountIn] = useState('')
  const [amountOut, setAmountOut] = useState('')
  const [tradeType, setTradeType] = useState<'EXACT_INPUT' | 'EXACT_OUTPUT'>('EXACT_INPUT')
  const [successMessage, setSuccessMessage] = useState('')
  const [showD20Modal, setShowD20Modal] = useState(false)

  const balanceIn = useTokenBalance(tokenIn)
  const balanceOut = useTokenBalance(tokenOut)

  const {
    quoteResult,
    loading,
    swapping,
    error,
    txHash,
    getQuote,
    executeSwap,
    clearError,
    clearTx,
  } = useSwap()

  // Reset tokens when chain changes
  useEffect(() => {
    const tokens = POPULAR_TOKENS.filter((t) => t.chainId === chainId)
    if (tokens.length >= 2) {
      setTokenIn(tokens[0])
      setTokenOut(tokens[1])
    }
  }, [chainId])

  // Debounced quote fetching
  const activeAmount = tradeType === 'EXACT_INPUT' ? amountIn : amountOut
  useEffect(() => {
    if (!activeAmount || !isConnected || parseFloat(activeAmount) === 0) return

    const timer = setTimeout(() => {
      getQuote(tokenIn, tokenOut, activeAmount, tradeType)
    }, 500)

    return () => clearTimeout(timer)
  }, [activeAmount, tokenIn, tokenOut, isConnected, getQuote, tradeType])

  // Update the computed field when quote comes back
  useEffect(() => {
    if (!quoteResult) return
    if (tradeType === 'EXACT_INPUT' && quoteResult.quote?.output?.amount) {
      setAmountOut(formatTokenAmount(quoteResult.quote.output.amount, tokenOut.decimals))
    } else if (tradeType === 'EXACT_OUTPUT' && quoteResult.quote?.input?.amount) {
      setAmountIn(formatTokenAmount(quoteResult.quote.input.amount, tokenIn.decimals))
    }
  }, [quoteResult, tradeType, tokenIn.decimals, tokenOut.decimals])

  const handleSwapTokens = useCallback(() => {
    setTokenIn(tokenOut)
    setTokenOut(tokenIn)
    setAmountIn('')
    setAmountOut('')
    setTradeType('EXACT_INPUT')
  }, [tokenIn, tokenOut])

  const handleSwap = useCallback(() => {
    // Intercept swap - show D20 modal instead of executing directly
    setShowD20Modal(true)
  }, [])

  const handleD20Confirm = useCallback(async (slippage: number) => {
    setShowD20Modal(false)
    await executeSwap(tokenIn, slippage)
    setSuccessMessage(getRandomMessage())
  }, [executeSwap, tokenIn])

  const handleD20Cancel = useCallback(() => {
    setShowD20Modal(false)
  }, [])

  const gasEstimate = quoteResult?.quote?.gasFeeUSD
    ? `~$${Number(quoteResult.quote.gasFeeUSD).toFixed(2)}`
    : ''

  const hasAmount = tradeType === 'EXACT_INPUT' ? !!amountIn : !!amountOut

  return (
    <div className="swap-widget">
      <div className="swap-header">
        <h2>Swap</h2>
        <div className="swap-header-corn">Cast your exchange spell</div>
      </div>

      {/* Token In */}
      <div className="swap-input-container">
        <div className="swap-input-label-row">
          <span className="swap-input-label">You pay</span>
          {isConnected && balanceIn !== null && (
            <button
              className="swap-balance"
              onClick={() => { setAmountIn(balanceIn); setTradeType('EXACT_INPUT'); setAmountOut(''); clearError() }}
              title="Use max balance"
            >
              Balance: {balanceIn}
            </button>
          )}
        </div>
        <div className="swap-input-row">
          <input
            className="swap-amount-input"
            type="text"
            inputMode="decimal"
            placeholder="0.0"
            value={tradeType === 'EXACT_OUTPUT' && loading ? '...' : amountIn}
            readOnly={tradeType === 'EXACT_OUTPUT' && loading}
            onChange={(e) => {
              const val = e.target.value
              if (/^[0-9]*\.?[0-9]*$/.test(val)) {
                setAmountIn(val)
                setAmountOut('')
                setTradeType('EXACT_INPUT')
                clearError()
              }
            }}
          />
          <TokenSelector
            selected={tokenIn}
            onSelect={setTokenIn}
            otherToken={tokenOut}
            chainId={chainId}
          />
        </div>
      </div>

      {/* Swap direction button */}
      <div className="swap-direction">
        <button className="swap-direction-btn" onClick={handleSwapTokens} title="Switch tokens">
          <span className="corn-arrow">🎲</span>
        </button>
      </div>

      {/* Token Out */}
      <div className="swap-input-container">
        <div className="swap-input-label-row">
          <span className="swap-input-label">You receive</span>
          {isConnected && balanceOut !== null && (
            <span className="swap-balance">Balance: {balanceOut}</span>
          )}
        </div>
        <div className="swap-input-row">
          <input
            className="swap-amount-input"
            type="text"
            inputMode="decimal"
            placeholder="0.0"
            value={tradeType === 'EXACT_INPUT' && loading ? '...' : amountOut}
            readOnly={tradeType === 'EXACT_INPUT' && loading}
            onChange={(e) => {
              const val = e.target.value
              if (/^[0-9]*\.?[0-9]*$/.test(val)) {
                setAmountOut(val)
                setAmountIn('')
                setTradeType('EXACT_OUTPUT')
                clearError()
              }
            }}
          />
          <TokenSelector
            selected={tokenOut}
            onSelect={setTokenOut}
            otherToken={tokenIn}
            chainId={chainId}
          />
        </div>
      </div>

      {/* Quote details */}
      {quoteResult && (
        <div className="swap-details">
          <div className="swap-detail-row">
            <span>Route</span>
            <span className="swap-route-badge">{quoteResult.routing}</span>
          </div>
          {gasEstimate && (
            <div className="swap-detail-row">
              <span>Est. gas</span>
              <span>{gasEstimate}</span>
            </div>
          )}
          <div className="swap-detail-row">
            <span>Dungeon Tax</span>
            <span>0.5%</span>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="swap-error">
          <span>Critical failure!</span> {error}
        </div>
      )}

      {/* Success */}
      {txHash && (
        <div className="swap-success">
          <div className="swap-success-pun">{successMessage}</div>
          {isDemoMode ? (
            <div className="swap-demo-notice">Demo mode - no real transaction sent</div>
          ) : (
            <a
              href={explorerTxUrl(tokenIn.chainId, txHash)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View transaction
            </a>
          )}
          <button className="swap-new-btn" onClick={clearTx}>
            New Swap
          </button>
        </div>
      )}

      {/* Swap button */}
      {!txHash && (
        <button
          className={`swap-btn ${loading || swapping ? 'loading' : ''}`}
          disabled={!isConnected || !quoteResult || loading || swapping}
          onClick={handleSwap}
        >
          {!isConnected
            ? 'Connect wallet to swap'
            : loading
              ? 'Fetching best price...'
              : swapping
                ? 'Casting spell...'
                : !hasAmount
                  ? 'Enter an amount'
                  : !quoteResult
                    ? 'Enter an amount'
                    : isDemoMode
                      ? 'Embark (Demo)'
                      : 'Embark'}
          </button>
      )}

      {/* D20 Roll Modal */}
      {showD20Modal && (
        <D20RollModal
          character={selectedCharacter}
          onConfirm={handleD20Confirm}
          onCancel={handleD20Cancel}
        />
      )}
    </div>
  )
}
