import { useState, useCallback } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './config/wagmi'
import { DemoContext, DEMO_WALLET } from './config/demo'
import { ConnectButton } from './components/ConnectButton'
import { SwapWidget } from './components/SwapWidget'

const queryClient = new QueryClient()

const API_KEY = import.meta.env.VITE_UNISWAP_API_KEY

function App() {
  const [isDemoMode, setIsDemoMode] = useState(false)
  const toggleDemo = useCallback(() => setIsDemoMode((prev) => !prev), [])

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <DemoContext.Provider value={{ isDemoMode, demoAddress: DEMO_WALLET, toggleDemo }}>
          {/* Falling corn kernels background */}
          <div className="cornfield">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="kernel">
                {['🌽', '🌾', '🍿', '🌽', '🌾', '🌽', '🍿', '🌽', '🌾', '🌽'][i]}
              </div>
            ))}
          </div>

          <div className="app">
            {/* Header */}
            <header className="header">
              <div className="logo">
                <span className="logo-corn">🌽</span>
                <div>
                  <div className="logo-text">CornSwap</div>
                  <div className="logo-tagline">Decentralized Ear-to-Ear Exchange</div>
                </div>
              </div>
              <ConnectButton />
            </header>

            {/* Main swap area */}
            <main className="swap-container">
              {!API_KEY && (
                <div className="api-key-banner">
                  Add your Uniswap API key to <code>.env</code> to enable swaps:<br />
                  <code>VITE_UNISWAP_API_KEY=your_key_here</code><br />
                  Get one at <a href="https://developer.uniswap.org/" target="_blank" rel="noopener noreferrer">developer.uniswap.org</a>
                </div>
              )}
              <SwapWidget />
            </main>

            {/* Footer */}
            <footer className="footer">
              Powered by <a href="https://uniswap.org" target="_blank" rel="noopener noreferrer">Uniswap</a> Trading API &middot; Built with kernels of love
            </footer>
          </div>
        </DemoContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
