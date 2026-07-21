import { useState, useCallback, useEffect } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './config/wagmi'
import { DemoContext, DEMO_WALLET } from './config/demo'
import { ConnectButton } from './components/ConnectButton'
import { SwapWidget } from './components/SwapWidget'
import { CharacterSelect, type CharacterClass, getCharacterIcon } from './components/CharacterSelect'

const queryClient = new QueryClient()

const API_KEY = import.meta.env.VITE_UNISWAP_API_KEY

// More D&D themed falling elements
const FALLING_ELEMENTS = [
  '🎲', '⚄', '⚅', '🎲', '✨', '🎲', '⚄', '✨', '🎲', '⚅',
  '⚔️', '🛡️', '🗡️', '⚔️', '🛡️', '✨', '🔮', '✨', '⚡', '✨',
  '🎲', '⚄', '⚅', '✨', '🔮', '⚔️', '🛡️', '✨', '🎲', '⚅',
  '✨', '⚡', '🔮', '✨', '🎲', '⚄', '⚅', '✨', '🛡️', '⚔️'
]

function App() {
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterClass | null>(null)
  const toggleDemo = useCallback(() => setIsDemoMode((prev) => !prev), [])

  // Load character from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('dnd-character') as CharacterClass | null
    if (stored && ['Rogue', 'Wizard', 'Paladin'].includes(stored)) {
      setSelectedCharacter(stored)
    }
  }, [])

  const handleCharacterSelect = useCallback((character: CharacterClass) => {
    setSelectedCharacter(character)
  }, [])

  const handleChangeCharacter = useCallback(() => {
    localStorage.removeItem('dnd-character')
    localStorage.removeItem('dnd-rogue-reroll-used') // Also reset reroll for new character
    setSelectedCharacter(null)
  }, [])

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
              <div className="header-actions">
                {selectedCharacter && (
                  <button className="character-change-btn" onClick={handleChangeCharacter} title="Change Character">
                    <span className="character-change-icon">{getCharacterIcon(selectedCharacter)}</span>
                    <span className="character-change-text">Character</span>
                  </button>
                )}
                <ConnectButton />
              </div>
            </header>

            {/* Main swap area */}
            <main className="swap-container">
              {!selectedCharacter ? (
                <CharacterSelect onSelect={handleCharacterSelect} />
              ) : (
                <>
                  {!API_KEY && (
                    <div className="api-key-banner">
                      Add your Uniswap API key to <code>.env</code> to enable swaps:<br />
                      <code>VITE_UNISWAP_API_KEY=your_key_here</code><br />
                      Get one at <a href="https://developers.uniswap.org/dashboard" target="_blank" rel="noopener noreferrer">developers.uniswap.org/dashboard</a>
                    </div>
                  )}
                  <SwapWidget selectedCharacter={selectedCharacter} />
                </>
              )}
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
