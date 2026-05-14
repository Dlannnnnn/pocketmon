import React from 'react';
import { Card, PokemonCard, TrainerCard, EnergyCard, EnergyType } from '../types';
import { cardImages } from '../data/cardImages';

const energySymbols: Record<EnergyType, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  psychic: '🔮', fighting: '👊', dark: '🌑', steel: '⚙️', colorless: '⭐',
};

interface Props {
  card: Card;
  onClick?: () => void;
  onInspect?: () => void;
  small?: boolean;
  highlight?: boolean;
  disabled?: boolean;
}

export const CardView: React.FC<Props> = ({ card, onClick, onInspect, small, highlight, disabled }) => {
  if (card.type === 'pokemon') return <PokemonCardView card={card} onClick={onClick} onInspect={onInspect} small={small} highlight={highlight} disabled={disabled} />;
  if (card.type === 'trainer') return <TrainerCardView card={card} onClick={onClick} onInspect={onInspect} small={small} highlight={highlight} disabled={disabled} />;
  return <EnergyCardView card={card} onClick={onClick} onInspect={onInspect} small={small} highlight={highlight} disabled={disabled} />;
};

const InspectBtn: React.FC<{ onInspect?: () => void }> = ({ onInspect }) => {
  if (!onInspect) return null;
  return (
    <button
      className="card-inspect-btn"
      onClick={e => { e.stopPropagation(); onInspect(); }}
      title="查看详情"
    >
      详
    </button>
  );
};

const PokemonCardView: React.FC<{ card: PokemonCard } & Omit<Props, 'card'>> = ({
  card, onClick, onInspect, small, highlight, disabled,
}) => {
  const img = card.cardImage || cardImages[card.name];
  return (
    <div
      className={`card pokemon-card ${small ? 'small' : ''} ${highlight ? 'highlight' : ''} ${disabled ? 'disabled' : ''} ${card.isEx ? 'ex-border' : ''} ${card.isVStar ? 'vstar-border' : ''} ${img ? 'has-img' : ''}`}
      onClick={disabled ? undefined : onClick}
    >
      <InspectBtn onInspect={onInspect} />
      {img ? (
        <img className="card-real-img" src={img} alt={card.name} draggable={false} />
      ) : (
        <>
          <div className="card-header">
            <span className="card-name">{card.name}</span>
            <span className="card-hp">HP{card.hp}</span>
          </div>
          <div className="card-image" style={{ backgroundColor: card.imageColor }}>
            <span className="card-stage">{card.stage === 'basic' ? '基础' : card.stage === 'stage1' ? 'S1' : 'S2'}</span>
          </div>
        </>
      )}
    </div>
  );
};

const TrainerCardView: React.FC<{ card: TrainerCard } & Omit<Props, 'card'>> = ({
  card, onClick, onInspect, small, highlight, disabled,
}) => {
  const img = cardImages[card.name];
  return (
    <div
      className={`card trainer-card ${small ? 'small' : ''} ${highlight ? 'highlight' : ''} ${disabled ? 'disabled' : ''} ${img ? 'has-img' : ''}`}
      onClick={disabled ? undefined : onClick}
    >
      <InspectBtn onInspect={onInspect} />
      {img ? (
        <img className="card-real-img" src={img} alt={card.name} draggable={false} />
      ) : (
        <>
          <div className="card-header">
            <span className="card-name">{card.name}</span>
            <span className="card-type-badge">{card.trainerType === 'supporter' ? '支援' : '物品'}</span>
          </div>
          <div className="card-image trainer-img">🎴</div>
        </>
      )}
    </div>
  );
};

const EnergyCardView: React.FC<{ card: EnergyCard } & Omit<Props, 'card'>> = ({
  card, onClick, onInspect, small, highlight, disabled,
}) => {
  const img = cardImages[card.name];
  return (
    <div
      className={`card energy-card ${small ? 'small' : ''} ${highlight ? 'highlight' : ''} ${disabled ? 'disabled' : ''} ${img ? 'has-img' : ''}`}
      onClick={disabled ? undefined : onClick}
    >
      <InspectBtn onInspect={onInspect} />
      {img ? (
        <img className="card-real-img" src={img} alt={card.name} draggable={false} />
      ) : (
        <>
          <div className="energy-symbol">{energySymbols[card.energyType]}</div>
          <div className="energy-name">{card.name}</div>
        </>
      )}
    </div>
  );
};
