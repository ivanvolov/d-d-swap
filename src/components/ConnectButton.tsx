import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi'
import { CHAIN_NAMES } from '../config/tokens'
import { useDemo, DEMO_WALLET } from '../config/demo'

export function ConnectButton() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain, chains } = useSwitchChain()
  const { isDemoMode, toggleDemo } = useDemo()

  if (isDemoMode) {
    return (
      <div className="connect-area">
        <select
          className="chain-select"
          value={chainId}
          onChange={(e) => switchChain({ chainId: Number(e.target.value) })}
        >
          {chains.map((chain) => (
            <option key={chain.id} value={chain.id}>
              {CHAIN_NAMES[chain.id] || chain.name}
            </option>
          ))}
        </select>
        <button className="connect-btn demo-btn" onClick={toggleDemo}>
          {DEMO_WALLET.slice(0, 6)}...{DEMO_WALLET.slice(-4)}
          <span className="demo-badge">DEMO</span>
        </button>
      </div>
    )
  }

  if (isConnected && address) {
    return (
      <div className="connect-area">
        <select
          className="chain-select"
          value={chainId}
          onChange={(e) => switchChain({ chainId: Number(e.target.value) })}
        >
          {chains.map((chain) => (
            <option key={chain.id} value={chain.id}>
              {CHAIN_NAMES[chain.id] || chain.name}
            </option>
          ))}
        </select>
        <button className="connect-btn connected" onClick={() => disconnect()}>
          {address.slice(0, 6)}...{address.slice(-4)}
        </button>
      </div>
    )
  }

  return (
    <div className="connect-area">
      <button className="connect-btn demo-toggle" onClick={toggleDemo}>
        Demo
      </button>
      <button
        className="connect-btn"
        onClick={() => {
          const connector = connectors[0]
          if (connector) connect({ connector })
        }}
      >
        Connect Wallet
      </button>
    </div>
  )
}
