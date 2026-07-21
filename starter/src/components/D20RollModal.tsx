import { useState, useEffect, useCallback } from 'react'
import type { CharacterClass } from './CharacterSelect'

interface D20RollModalProps {
  character: CharacterClass
  onConfirm: (slippage: number) => void
  onCancel: () => void
}

interface RollResult {
  roll: number
  message: string
  emoji: string
  slippage: number
}

function getSlippageFromRoll(roll: number): RollResult {
  if (roll === 1) {
    return { roll: 1, message: 'A Goblin robbed you!', emoji: '💀', slippage: 5 }
  } else if (roll >= 2 && roll <= 5) {
    return { roll, message: 'Bad Omen', emoji: '😬', slippage: 3 }
  } else if (roll >= 6 && roll <= 10) {
    return { roll, message: 'Uneventful Journey', emoji: '😐', slippage: 1 }
  } else if (roll >= 11 && roll <= 15) {
    return { roll, message: 'Favorable Winds', emoji: '💪', slippage: 0.5 }
  } else if (roll >= 16 && roll <= 19) {
    return { roll, message: 'Swift & True', emoji: '⚡', slippage: 0.3 }
  } else {
    return { roll: 20, message: 'NATURAL 20 — The gods smile upon you!', emoji: '🎉', slippage: 0.1 }
  }
}

export function D20RollModal({ character, onConfirm, onCancel }: D20RollModalProps) {
  const [isRolling, setIsRolling] = useState(true)
  const [currentRoll, setCurrentRoll] = useState(0)
  const [finalRoll, setFinalRoll] = useState<number | null>(null)
  const [result, setResult] = useState<RollResult | null>(null)
  const [showReroll, setShowReroll] = useState(false)
  const [wildMagicTriggered, setWildMagicTriggered] = useState(false)

  const performRoll = useCallback(() => {
    let roll = Math.floor(Math.random() * 20) + 1

    // Paladin passive: Minimum roll of 6
    if (character === 'Paladin' && roll < 6) {
      roll = 6
    }

    setFinalRoll(roll)
    setIsRolling(false)

    // Check for Wild Magic (Wizard passive) - 10% chance
    if (character === 'Wizard' && Math.random() < 0.1) {
      setWildMagicTriggered(true)
      // Reroll and take worse result
      const secondRoll = Math.floor(Math.random() * 20) + 1
      const firstResult = getSlippageFromRoll(roll)
      const secondResult = getSlippageFromRoll(secondRoll)
      const worseResult = firstResult.slippage > secondResult.slippage ? firstResult : secondResult
      setResult(worseResult)
      setFinalRoll(worseResult.roll)
    } else {
      const rollResult = getSlippageFromRoll(roll)
      setResult(rollResult)
    }

    // Show reroll button for Rogue if not used
    const rerollUsed = localStorage.getItem('dnd-rogue-reroll-used') === 'true'
    if (character === 'Rogue' && !rerollUsed) {
      setShowReroll(true)
    }
  }, [character])

  // Initial roll animation
  useEffect(() => {
    if (!isRolling) return

    const rollDuration = 2000 // 2 seconds of rolling
    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      if (elapsed >= rollDuration) {
        clearInterval(interval)
        performRoll()
      } else {
        // Show random numbers during roll
        setCurrentRoll(Math.floor(Math.random() * 20) + 1)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [isRolling, performRoll])

  const handleReroll = () => {
    localStorage.setItem('dnd-rogue-reroll-used', 'true')
    setShowReroll(false)
    setIsRolling(true)
    setResult(null)
    setFinalRoll(null)
    setWildMagicTriggered(false)
  }

  const handleConfirm = () => {
    if (result) {
      onConfirm(result.slippage)
    }
  }

  return (
    <div className="d20-modal-overlay" onClick={onCancel}>
      <div className="d20-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="d20-modal-header">
          <h2>Roll for Your Quest</h2>
        </div>

        <div className="d20-dice-container">
          {isRolling ? (
            <div className="d20-dice rolling">
              <div className="d20-face">{currentRoll}</div>
            </div>
          ) : (
            <div className="d20-dice landed">
              <div className="d20-face final">{finalRoll}</div>
            </div>
          )}
        </div>

        {wildMagicTriggered && (
          <div className="wild-magic-banner">
            ⚡ Wild Magic!
          </div>
        )}

        {result && (
          <>
            <div className="roll-result-banner">
              <div className="roll-result-emoji">{result.emoji}</div>
              <div className="roll-result-message">{result.message}</div>
              <div className="roll-result-slippage">Dungeon Tax: {result.slippage}%</div>
            </div>

            {showReroll && (
              <button className="d20-reroll-btn" onClick={handleReroll}>
                Reroll
              </button>
            )}

            <div className="d20-modal-actions">
              <button className="d20-confirm-btn" onClick={handleConfirm}>
                Confirm Quest
              </button>
              <button className="d20-cancel-btn" onClick={onCancel}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
