import { useState } from 'react'
import { POPULAR_TOKENS, type Token } from '../config/tokens'

interface TokenSelectorProps {
  selected: Token
  onSelect: (token: Token) => void
  otherToken: Token
  chainId: number
}

export function TokenSelector({ selected, onSelect, otherToken, chainId }: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  const tokens = POPULAR_TOKENS.filter((t) => t.chainId === chainId)

  return (
    <div className="token-selector">
      <button className="token-selector-btn" onClick={() => setIsOpen(!isOpen)}>
        <TokenIcon token={selected} />
        <span className="token-symbol">{selected.symbol}</span>
        <span className="chevron">{isOpen ? '\u25B2' : '\u25BC'}</span>
      </button>

      {isOpen && (
        <div className="token-dropdown">
          <div className="token-dropdown-header">Choose your token</div>
          {tokens.map((token) => {
            const isDisabled = token.address === otherToken.address
            return (
              <button
                key={token.address}
                className={`token-option ${isDisabled ? 'disabled' : ''}`}
                disabled={isDisabled}
                onClick={() => {
                  onSelect(token)
                  setIsOpen(false)
                }}
              >
                <TokenIcon token={token} />
                <div className="token-option-info">
                  <span className="token-option-symbol">{token.symbol}</span>
                  <span className="token-option-name">{token.name}</span>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

function TokenIcon({ token }: { token: Token }) {
  const [errored, setErrored] = useState(false)

  if (errored || !token.logoUrl) {
    return <div className="token-icon-fallback">{token.symbol[0]}</div>
  }

  return (
    <img
      className="token-icon"
      src={token.logoUrl}
      alt={token.symbol}
      onError={() => setErrored(true)}
    />
  )
}
