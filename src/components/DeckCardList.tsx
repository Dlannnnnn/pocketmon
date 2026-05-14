import React, { useMemo, useState } from 'react';
import { Deck, Card, PokemonCard, TrainerCard, EnergyCard, EnergyType } from '../types';
import { cardImages } from '../data/cardImages';

const energySymbols: Record<EnergyType, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  psychic: '🔮', fighting: '👊', dark: '🌑', steel: '⚙️', colorless: '⭐',
};

interface CardGroup {
  card: Card;
  count: number;
}

function groupCards(cards: Card[]): { pokemon: CardGroup[]; trainers: CardGroup[]; energy: CardGroup[] } {
  const map = new Map<string, { card: Card; count: number }>();
  for (const c of cards) {
    const key = c.name;
    const existing = map.get(key);
    if (existing) {
      existing.count++;
    } else {
      map.set(key, { card: c, count: 1 });
    }
  }

  const pokemon: CardGroup[] = [];
  const trainers: CardGroup[] = [];
  const energy: CardGroup[] = [];

  for (const g of map.values()) {
    if (g.card.type === 'pokemon') pokemon.push(g);
    else if (g.card.type === 'trainer') trainers.push(g);
    else energy.push(g);
  }

  pokemon.sort((a, b) => {
    const pa = a.card as PokemonCard, pb = b.card as PokemonCard;
    const stageOrder = { basic: 0, stage1: 1, stage2: 2 };
    return stageOrder[pa.stage] - stageOrder[pb.stage] || pb.hp - pa.hp;
  });

  return { pokemon, trainers, energy };
}

interface Props {
  deck: Deck;
  onClose: () => void;
}

function getCardImage(card: Card): string | undefined {
  if (card.type === 'pokemon') {
    return (card as PokemonCard).cardImage || cardImages[card.name];
  }
  return cardImages[card.name];
}

export const DeckCardList: React.FC<Props> = ({ deck, onClose }) => {
  const { pokemon, trainers, energy } = useMemo(() => groupCards(deck.cards), [deck]);
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  const totalPokemon = pokemon.reduce((s, g) => s + g.count, 0);
  const totalTrainers = trainers.reduce((s, g) => s + g.count, 0);
  const totalEnergy = energy.reduce((s, g) => s + g.count, 0);

  return (
    <div className="card-list-overlay" onClick={onClose}>
      <div className="card-list-modal" onClick={e => e.stopPropagation()}>
        <div className="card-list-header" style={{ borderColor: deck.coverColor }}>
          <div className="card-list-title">
            <h2>{deck.name}</h2>
            <span className="card-list-total">{deck.cards.length}张卡牌</span>
          </div>
          <p className="card-list-desc">{deck.description}</p>
          <button className="card-list-close" onClick={onClose}>✕</button>
        </div>

        <div className="card-list-body">
          {/* 宝可梦 */}
          <div className="card-list-section">
            <div className="section-header">
              <span className="section-title">宝可梦</span>
              <span className="section-count">{totalPokemon}张</span>
            </div>
            {pokemon.map(({ card, count }) => {
              const p = card as PokemonCard;
              const img = getCardImage(p);
              return (
                <div key={p.name} className={`card-list-row ${p.isEx ? 'row-ex' : ''} ${p.isVStar ? 'row-vstar' : ''}`}>
                  {img ? (
                    <div className="row-thumb" onClick={() => setPreviewImg(img)}>
                      <img src={img} alt={p.name} draggable={false} />
                    </div>
                  ) : (
                    <div className="row-color" style={{ backgroundColor: p.imageColor }} />
                  )}
                  <div className="row-main">
                    <div className="row-top">
                      <span className="row-name">
                        {p.name}
                        {p.isEx && <span className="ex-tag">ex</span>}
                        {p.isVStar && <span className="vstar-tag">VS</span>}
                      </span>
                      <span className="row-count">×{count}</span>
                    </div>
                    <div className="row-meta">
                      <span className="meta-badge stage-badge">
                        {p.stage === 'basic' ? '基础' : p.stage === 'stage1' ? 'Stage1' : 'Stage2'}
                      </span>
                      <span className="meta-badge hp-badge">HP {p.hp}</span>
                      <span className="meta-badge type-badge">{energySymbols[p.energyType]}</span>
                      {p.prizeValue > 1 && <span className="meta-badge prize-badge-sm">⭐×{p.prizeValue}</span>}
                      {p.weakness && <span className="meta-badge">弱点 {energySymbols[p.weakness]}</span>}
                      <span className="meta-badge">逃跑 {p.retreatCost}</span>
                    </div>
                    {p.ability && (
                      <div className="row-ability">
                        <span className="row-ability-label">特性</span>
                        <span className="row-ability-name">{p.ability.name}</span>
                        <span className="row-ability-desc">{p.ability.description}</span>
                      </div>
                    )}
                    <div className="row-attacks">
                      {p.attacks.map((atk, i) => (
                        <div key={i} className="row-attack">
                          <div className="row-atk-header">
                            <span className="row-atk-cost">
                              {atk.cost.map((c, j) => (
                                <span key={j}>{Array(c.amount).fill(energySymbols[c.type]).join('')}</span>
                              ))}
                            </span>
                            <span className="row-atk-name">{atk.name}</span>
                            <span className="row-atk-dmg">{atk.damage > 0 ? atk.damage : '-'}</span>
                          </div>
                          {atk.effect && <div className="row-atk-effect">{atk.effect}</div>}
                        </div>
                      ))}
                    </div>
                    {p.evolvesFrom && (
                      <div className="row-evolve">由 {p.evolvesFrom} 进化</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 训练师 */}
          <div className="card-list-section">
            <div className="section-header">
              <span className="section-title">训练师</span>
              <span className="section-count">{totalTrainers}张</span>
            </div>
            {trainers.map(({ card, count }) => {
              const t = card as TrainerCard;
              const img = getCardImage(t);
              return (
                <div key={t.name} className="card-list-row">
                  {img ? (
                    <div className="row-thumb" onClick={() => setPreviewImg(img)}>
                      <img src={img} alt={t.name} draggable={false} />
                    </div>
                  ) : (
                    <div className="row-color" style={{ backgroundColor: '#4a4a6a' }} />
                  )}
                  <div className="row-main">
                    <div className="row-top">
                      <span className="row-name">{t.name}</span>
                      <span className="row-count">×{count}</span>
                    </div>
                    <div className="row-meta">
                      <span className={`meta-badge ${t.trainerType === 'supporter' ? 'supporter-badge' : 'item-badge'}`}>
                        {t.trainerType === 'supporter' ? '支援者' : '物品'}
                      </span>
                    </div>
                    <div className="row-desc">{t.description}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 能量 */}
          <div className="card-list-section">
            <div className="section-header">
              <span className="section-title">能量</span>
              <span className="section-count">{totalEnergy}张</span>
            </div>
            {energy.map(({ card, count }) => {
              const e = card as EnergyCard;
              const img = getCardImage(e);
              return (
                <div key={e.name} className="card-list-row">
                  {img ? (
                    <div className="row-thumb" onClick={() => setPreviewImg(img)}>
                      <img src={img} alt={e.name} draggable={false} />
                    </div>
                  ) : (
                    <div className="row-color" style={{ backgroundColor: '#3a3a5a' }} />
                  )}
                  <div className="row-main">
                    <div className="row-top">
                      <span className="row-name">
                        {energySymbols[e.energyType]} {e.name}
                      </span>
                      <span className="row-count">×{count}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {previewImg && (
        <div className="card-list-preview-overlay" onClick={e => { e.stopPropagation(); setPreviewImg(null); }}>
          <img src={previewImg} alt="卡牌大图" className="card-list-preview-img" />
        </div>
      )}
    </div>
  );
};
