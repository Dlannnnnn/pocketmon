import React, { useState } from 'react';
import { Deck } from '../types';
import { allDecks } from '../data/decks';
import { DeckCardList } from './DeckCardList';

interface Props {
  onStart: (playerDeck: Deck, opponentDeck: Deck) => void;
}

const energyIcons: Record<string, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  psychic: '🔮', fighting: '👊', dark: '🌑', steel: '⚙️', colorless: '⭐',
};

export const DeckSelect: React.FC<Props> = ({ onStart }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [viewingDeck, setViewingDeck] = useState<Deck | null>(null);

  const handleStart = () => {
    if (!selected) return;
    const pDeck = allDecks.find(d => d.id === selected)!;
    const opponents = allDecks.filter(d => d.id !== selected);
    const oDeck = opponents[Math.floor(Math.random() * opponents.length)];
    onStart(pDeck, oDeck);
  };

  const handleViewCards = (e: React.MouseEvent, deck: Deck) => {
    e.stopPropagation();
    setViewingDeck(deck);
  };

  return (
    <div className="deck-select-screen">
      <div className="deck-select-header">
        <h1>宝可梦卡牌对战</h1>
        <p>选择你的卡组开始对战 · 每组60张 · 6张奖赏卡</p>
      </div>
      <div className="deck-grid">
        {allDecks.map(deck => (
          <div
            key={deck.id}
            className={`deck-card ${selected === deck.id ? 'selected' : ''}`}
            onClick={() => setSelected(deck.id)}
            style={{ '--deck-color': deck.coverColor } as React.CSSProperties}
          >
            <div className="deck-card-icon">
              {deck.coverImage
                ? <img src={deck.coverImage} alt={deck.name} className="deck-cover-img" />
                : energyIcons[deck.energyType]
              }
            </div>
            <div className="deck-card-name">{deck.name}</div>
            <div className="deck-card-desc">{deck.description}</div>
            <div
              className="deck-card-count"
              onClick={(e) => handleViewCards(e, deck)}
            >
              {deck.cards.length}张卡牌 <span className="view-cards-hint">查看 →</span>
            </div>
          </div>
        ))}
      </div>
      <button
        className="start-btn"
        disabled={!selected}
        onClick={handleStart}
      >
        开始对战
      </button>

      {viewingDeck && (
        <DeckCardList deck={viewingDeck} onClose={() => setViewingDeck(null)} />
      )}
    </div>
  );
};
