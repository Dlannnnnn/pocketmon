import React, { useState } from 'react';
import { Card, PokemonCard } from '../types';
import { cardImages } from '../data/cardImages';

interface Props {
  title: string;
  description: string;
  cards: Card[];
  minPick: number;
  maxPick: number;
  onConfirm: (selected: Card[]) => void;
  onCancel: () => void;
  canSelect?: (card: Card, currentSelected: Card[]) => string | null;
}

export const CardPicker: React.FC<Props> = ({ title, description, cards, minPick, maxPick, onConfirm, onCancel, canSelect }) => {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [hint, setHint] = useState<string | null>(null);

  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) {
      next.delete(id);
      setHint(null);
    } else if (next.size < maxPick) {
      if (canSelect) {
        const card = cards.find(c => c.id === id);
        const currentSelected = cards.filter(c => next.has(c.id));
        if (card) {
          const reason = canSelect(card, currentSelected);
          if (reason) {
            setHint(reason);
            return;
          }
        }
      }
      next.add(id);
      setHint(null);
    }
    setSelected(next);
  };

  const handleConfirm = () => {
    if (selected.size < minPick) return;
    onConfirm(cards.filter(c => selected.has(c.id)));
  };

  return (
    <div className="picker-overlay" onClick={onCancel}>
      <div className="picker-modal" onClick={e => e.stopPropagation()}>
        <h3 className="picker-title">{title}</h3>
        <p className="picker-desc">{description}</p>
        <p className="picker-hint">
          已选 {selected.size}/{maxPick}
          {minPick > 0 && `（至少选${minPick}张）`}
        </p>
        {hint && <p className="picker-hint" style={{ color: '#ff6b6b' }}>{hint}</p>}
        <div className="picker-cards">
          {cards.map(card => {
            const isSelected = selected.has(card.id);
            const img = card.type === 'pokemon' ? ((card as PokemonCard).cardImage || cardImages[card.name]) : cardImages[card.name];
            return (
              <div
                key={card.id}
                className={`picker-card ${isSelected ? 'picker-selected' : ''}`}
                onClick={() => toggle(card.id)}
              >
                {img ? (
                  <img src={img} alt={card.name} draggable={false} />
                ) : (
                  <div className="picker-card-fallback">
                    <div className="picker-card-name">{card.name}</div>
                    {card.type === 'pokemon' && <div className="picker-card-hp">HP {(card as PokemonCard).hp}</div>}
                  </div>
                )}
                {(card as any)._label && (
                  <div className={`picker-label ${(card as any)._label.includes('出战') ? 'picker-label-active' : 'picker-label-bench'}`}>
                    {(card as any)._label}
                  </div>
                )}
                {(card as any)._sublabel && (
                  <div className="picker-sublabel">{(card as any)._sublabel}</div>
                )}
                {isSelected && <div className="picker-check">✓</div>}
              </div>
            );
          })}
        </div>
        {cards.length === 0 && <p className="picker-empty">没有符合条件的卡牌</p>}
        <div className="picker-actions">
          <button
            className="confirm-yes"
            disabled={selected.size < minPick}
            onClick={handleConfirm}
          >
            确认选择 ({selected.size})
          </button>
          <button className="confirm-no" onClick={onCancel}>取消</button>
        </div>
      </div>
    </div>
  );
};
