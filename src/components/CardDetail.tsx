import React from 'react';
import { Card, PokemonCard, TrainerCard, EnergyCard, EnergyType, ActivePokemon } from '../types';
import { cardImages } from '../data/cardImages';

const energySymbols: Record<EnergyType, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  psychic: '🔮', fighting: '👊', dark: '🌑', steel: '⚙️', colorless: '⭐',
};

const energyNames: Record<EnergyType, string> = {
  fire: '火', water: '水', grass: '草', electric: '电',
  psychic: '超能', fighting: '格斗', dark: '恶', steel: '钢', colorless: '无色',
};

interface Props {
  card: Card;
  activePokemon?: ActivePokemon;
  onClose: () => void;
}

export const CardDetail: React.FC<Props> = ({ card, activePokemon, onClose }) => {
  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-modal" onClick={e => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose}>✕</button>
        {card.type === 'pokemon' && <PokemonDetail card={card} activePokemon={activePokemon} />}
        {card.type === 'trainer' && <TrainerDetail card={card} />}
        {card.type === 'energy' && <EnergyDetail card={card} />}
      </div>
    </div>
  );
};

const PokemonDetail: React.FC<{ card: PokemonCard; activePokemon?: ActivePokemon }> = ({ card, activePokemon }) => {
  const hpNow = activePokemon?.currentHp ?? card.hp;
  const hpPercent = Math.max(0, (hpNow / card.hp) * 100);
  const hpColor = hpPercent > 50 ? '#4caf50' : hpPercent > 25 ? '#ff9800' : '#f44336';

  return (
    <div className="detail-content">
      {card.cardImage ? (
        <div className="detail-card-image">
          <img src={card.cardImage} alt={card.name} />
          {card.prizeValue > 1 && <div className="detail-banner-prize">击倒取 {card.prizeValue} 张奖赏</div>}
        </div>
      ) : (
        <div className="detail-banner" style={{ backgroundColor: card.imageColor }}>
          <div className="detail-banner-icon">{energySymbols[card.energyType]}</div>
          {card.prizeValue > 1 && <div className="detail-banner-prize">击倒取 {card.prizeValue} 张奖赏</div>}
        </div>
      )}

      <div className="detail-title-row">
        <h2>
          {card.name}
          {card.isEx && <span className="ex-badge">ex</span>}
          {card.isVStar && <span className="vstar-badge">VSTAR</span>}
        </h2>
        <span className="detail-hp-big">HP {card.hp}</span>
      </div>

      <div className="detail-tags">
        <span className="detail-tag">{card.stage === 'basic' ? '基础宝可梦' : card.stage === 'stage1' ? 'Stage 1' : 'Stage 2'}</span>
        <span className="detail-tag">{energySymbols[card.energyType]} {energyNames[card.energyType]}属性</span>
        {card.evolvesFrom && <span className="detail-tag">由 {card.evolvesFrom} 进化</span>}
      </div>

      {activePokemon && (
        <div className="detail-live-status">
          <div className="detail-hp-bar-wrap">
            <div className="detail-hp-bar" style={{ width: `${hpPercent}%`, backgroundColor: hpColor }} />
          </div>
          <div className="detail-hp-text">当前 HP: {Math.max(0, hpNow)} / {card.hp}</div>
          {activePokemon.attachedEnergy.length > 0 && (
            <div className="detail-energy-row">
              <span className="detail-label">已附能量：</span>
              {activePokemon.attachedEnergy.map((e, i) => <span key={i} className="detail-energy-icon">{energySymbols[e]}</span>)}
            </div>
          )}
          {activePokemon.statusCondition && (
            <div className="detail-status">状态异常: {activePokemon.statusCondition}</div>
          )}
        </div>
      )}

      {card.ability && (
        <div className="detail-ability">
          <div className="detail-section-label">
            <span className="detail-ability-tag">特性</span>
            {card.ability.name}
          </div>
          <p>{card.ability.description}</p>
        </div>
      )}

      <div className="detail-attacks-section">
        <div className="detail-section-title">招式</div>
        {card.attacks.map((atk, i) => (
          <div key={i} className="detail-attack-card">
            <div className="detail-atk-top">
              <div className="detail-atk-cost">
                {atk.cost.map((c, j) => (
                  <span key={j} className="detail-cost-pip">
                    {Array(c.amount).fill(energySymbols[c.type]).join('')}
                  </span>
                ))}
              </div>
              <span className="detail-atk-name">{atk.name}</span>
              <span className="detail-atk-dmg">{atk.damage > 0 ? atk.damage : '-'}</span>
            </div>
            {atk.effect && <div className="detail-atk-desc">{atk.effect}</div>}
          </div>
        ))}
      </div>

      <div className="detail-footer-info">
        {card.weakness && (
          <div className="detail-info-item">
            <span className="detail-label">弱点</span>
            <span>{energySymbols[card.weakness]} {energyNames[card.weakness]} ×2</span>
          </div>
        )}
        {card.resistance && (
          <div className="detail-info-item">
            <span className="detail-label">抵抗</span>
            <span>{energySymbols[card.resistance]} {energyNames[card.resistance]} -30</span>
          </div>
        )}
        <div className="detail-info-item">
          <span className="detail-label">撤退费用</span>
          <span>{card.retreatCost > 0 ? '⭐'.repeat(card.retreatCost) : '0（免费）'}</span>
        </div>
      </div>
    </div>
  );
};

const TrainerDetail: React.FC<{ card: TrainerCard }> = ({ card }) => {
  const img = cardImages[card.name];
  return (
  <div className="detail-content">
    {img ? (
      <div className="detail-card-image"><img src={img} alt={card.name} /></div>
    ) : (
      <div className="detail-banner trainer-detail-banner"><div className="detail-banner-icon">🎴</div></div>
    )}
    <div className="detail-title-row">
      <h2>{card.name}</h2>
      <span className="detail-type-label">{card.trainerType === 'supporter' ? '支援者' : '物品'}</span>
    </div>
    <div className="detail-trainer-desc">{card.description}</div>
    {card.trainerType === 'supporter' && (
      <div className="detail-trainer-rule">每回合只能使用1张支援者卡</div>
    )}
  </div>
  );
};

const EnergyDetail: React.FC<{ card: EnergyCard }> = ({ card }) => {
  const img = cardImages[card.name];
  return (
  <div className="detail-content">
    {img ? (
      <div className="detail-card-image"><img src={img} alt={card.name} /></div>
    ) : (
      <div className="detail-banner" style={{ backgroundColor: '#2a2a4a' }}>
        <div className="detail-banner-icon" style={{ fontSize: '3.5rem' }}>{energySymbols[card.energyType]}</div>
      </div>
    )}
    <div className="detail-title-row">
      <h2>{card.name}</h2>
      <span className="detail-type-label">{energyNames[card.energyType]}属性</span>
    </div>
    <div className="detail-trainer-desc">
      基本能量卡。每回合可以从手牌附加1张能量给场上的宝可梦。
    </div>
  </div>
  );
};
