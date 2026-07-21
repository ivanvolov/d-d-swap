import { useState, useCallback, useEffect } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './config/wagmi'
import { DemoContext, DEMO_WALLET } from './config/demo'
import { ConnectButton } from './components/ConnectButton'
import { SwapWidget } from './components/SwapWidget'
import { CharacterSelect, type CharacterClass, getCharacterIcon } from './components/CharacterSelect'

const queryClient = new QueryClient()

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
                  <div className="api-key-banner">
                    Live quotes and swaps are not wired in this template. Use <strong>Demo mode</strong> to try the UI, or open{' '}
                    <code>docs/swap-integration.md</code> and run the <code>swap-integration</code> skill to connect the Uniswap Trading API.
                  </div>
                  <SwapWidget selectedCharacter={selectedCharacter} />
                </>
              )}
            </main>

            {/* Footer */}
            <footer className="footer">
              Swap UI template &middot; Add live routing via <code>docs/swap-integration.md</code>
            </footer>
          </div>
        </DemoContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
