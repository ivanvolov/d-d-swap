import { useState } from 'react'

export type CharacterClass = 'Rogue' | 'Wizard' | 'Paladin'

interface Character {
  name: CharacterClass
  icon: string
  image: string
  passive: string
}

export const CHARACTERS: Character[] = [
  {
    name: 'Rogue',
    icon: '🗡️',
    image: '/1.png',
    passive: 'Master of chance: Reroll once per session',
  },
  {
    name: 'Wizard',
    icon: '🧙',
    image: '/2.png',
    passive: 'Wild Magic: 10% chance to reroll with worse outcome',
  },
  {
    name: 'Paladin',
    icon: '🛡️',
    image: '/3.png',
    passive: 'Divine Protection: Minimum roll of 6',
  },
]

export function getCharacterIcon(character: CharacterClass): string {
  return CHARACTERS.find((c) => c.name === character)?.icon || '🎲'
}

export function getCharacterImage(character: CharacterClass): string {
  return CHARACTERS.find((c) => c.name === character)?.image || ''
}

interface CharacterSelectProps {
  onSelect: (character: CharacterClass) => void
}

export function CharacterSelect({ onSelect }: CharacterSelectProps) {
  const [hovered, setHovered] = useState<CharacterClass | null>(null)

  const handleSelect = (character: CharacterClass) => {
    localStorage.setItem('dnd-character', character)
    onSelect(character)
  }

  return (
    <div className="character-select-container">
      <div className="character-select-header">
        <h1 className="character-select-title">Choose Your Adventurer</h1>
        <p className="character-select-subtitle">Select a character class to begin your quest</p>
      </div>
      <div className="character-select-grid">
        {CHARACTERS.map((character) => (
          <button
            key={character.name}
            className={`character-card ${hovered === character.name ? 'hovered' : ''}`}
            onMouseEnter={() => setHovered(character.name)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => handleSelect(character.name)}
          >
            <div className="character-image-container">
              <img 
                src={character.image} 
                alt={character.name}
                className="character-image"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
