import { useState, useCallback, useEffect } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './config/wagmi'
import { DemoContext, DEMO_WALLET } from './config/demo'
import { ConnectButton } from './components/ConnectButton'
import { SwapWidget } from './components/SwapWidget'

const queryClient = new QueryClient()

const API_KEY = import.meta.env.VITE_UNISWAP_API_KEY

// More D&D themed falling elements
const FALLING_ELEMENTS = [
  '🎲', '⚄', '⚅', '🎲', '✨', '🎲', '⚄', '✨', '🎲', '⚅',
  '⚔️', '🛡️', '🗡️', '⚔️', '🛡️', '✨', '🔮', '✨', '⚡', '✨',
  '🎲', '⚄', '⚅', '✨', '🔮', '⚔️', '🛡️', '✨', '🎲', '⚅',
  '✨', '⚡', '🔮', '✨', '🎲', '⚄', '⚅', '✨', '🛡️', '⚔️'
]

interface ClickEffect {
  id: number
  x: number
  y: number
  type: 'fireball' | 'salute'
}

function App() {
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [clickEffects, setClickEffects] = useState<ClickEffect[]>([])
  const toggleDemo = useCallback(() => setIsDemoMode((prev) => !prev), [])

  const handleClick = useCallback((e: MouseEvent) => {
    // Don't trigger on interactive elements
    const target = e.target as HTMLElement
    if (target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.closest('button') || target.closest('input') || target.closest('select')) {
      return
    }

    const effectType: 'fireball' | 'salute' = Math.random() > 0.5 ? 'fireball' : 'salute'
    const newEffect: ClickEffect = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      type: effectType,
    }
    
    setClickEffects((prev) => [...prev, newEffect])
    
    // Remove effect after animation completes
    setTimeout(() => {
      setClickEffects((prev) => prev.filter((eff) => eff.id !== newEffect.id))
    }, 2000)
  }, [])

  useEffect(() => {
    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [handleClick])

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <DemoContext.Provider value={{ isDemoMode, demoAddress: DEMO_WALLET, toggleDemo }}>
          {/* Floating dice and magic sparkles background */}
          <div className="cornfield">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="kernel">
                {FALLING_ELEMENTS[i]}
              </div>
            ))}
          </div>

          {/* Click effect animations */}
          {clickEffects.map((effect) => (
            <div
              key={effect.id}
              className={`click-effect click-effect-${effect.type}`}
              style={{
                left: `${effect.x}px`,
                top: `${effect.y}px`,
              }}
            >
              {effect.type === 'fireball' ? '🔥' : '✨'}
            </div>
          ))}

          <div className="app">
            {/* Header */}
            <header className="header">
              <div className="logo">
                <span className="logo-corn">🎲</span>
                <div>
                  <div className="logo-text">SpellSwap</div>
                  <div className="logo-tagline">Exchange Your Loot</div>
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
              Powered by <a href="https://uniswap.org" target="_blank" rel="noopener noreferrer">Uniswap</a> Trading API &middot; Built with magical incantations
            </footer>
          </div>
        </DemoContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
