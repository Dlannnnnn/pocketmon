import React from 'react';
import { ActivePokemon, EnergyType } from '../types';
import { cardImages } from '../data/cardImages';

const energySymbols: Record<EnergyType, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  psychic: '🔮', fighting: '👊', dark: '🌑', steel: '⚙️', colorless: '⭐',
};

const energyColors: Record<EnergyType, string> = {
  fire: '#F08030', water: '#6890F0', grass: '#78C850', electric: '#F8D030',
  psychic: '#A040A0', fighting: '#C03028', dark: '#705848', steel: '#B8B8D0', colorless: '#A8A878',
};

interface Props {
  pokemon: ActivePokemon;
  isOpponent?: boolean;
  onAttack?: (idx: number) => void;
  canAttack?: boolean;
  onInspect?: () => void;
  onUseAbility?: () => void;
}

const PASSIVE_ABILITIES = new Set([
  '毫不在意', '暗夜振翼', '恶作剧之锁', '振奋之心', '闪焰之幕',
  '浪花水帘', '老练招式', '电气象征', '漆黑灾祸',
  '夜光信号', '烈炎支配', '拓荒之路',
]);

export const ActivePokemonView: React.FC<Props> = ({ pokemon, isOpponent, onAttack, canAttack, onInspect, onUseAbility }) => {
  const hpPercent = Math.max(0, (pokemon.currentHp / pokemon.card.hp) * 100);
  const hpColor = hpPercent > 50 ? '#4caf50' : hpPercent > 25 ? '#ff9800' : '#f44336';
  const typeColor = energyColors[pokemon.card.energyType];
  const isEx = pokemon.card.isEx;
  const isVStar = pokemon.card.isVStar;
  const img = pokemon.card.cardImage || cardImages[pokemon.card.name];

  return (
    <div className={`active-pokemon ${isOpponent ? 'opponent' : 'player'}`}>
      <div
        className={`active-pokemon-card ${isEx ? 'ex-card' : ''} ${isVStar ? 'vstar-card' : ''}`}
        style={{ borderColor: typeColor }}
      >
        {onInspect && (
          <button
            className="active-inspect-btn"
            onClick={e => { e.stopPropagation(); onInspect(); }}
            title="查看详情"
          >
            详
          </button>
        )}

        {img ? (
          <div className="active-card-img-wrap">
            <img className="active-card-img" src={img} alt={pokemon.card.name} draggable={false} />
            <div className="active-card-overlay">
              <div className="hp-section">
                <div className="hp-bar-container">
                  <div className="hp-bar" style={{ width: `${hpPercent}%`, backgroundColor: hpColor }} />
                </div>
                <div className="hp-text">{Math.max(0, pokemon.currentHp)} / {pokemon.card.hp}</div>
              </div>
              <div className="energy-attached">
                {pokemon.attachedEnergy.map((e, i) => (
                  <span key={i} className="attached-energy" title={e}>{energySymbols[e]}</span>
                ))}
                {pokemon.attachedEnergy.length === 0 && <span className="no-energy">无能量</span>}
              </div>
              {pokemon.statusCondition && (
                <div className="status-badge">{pokemon.statusCondition}</div>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="active-header">
              <span className="active-name">
                {pokemon.card.name}
                {isEx && <span className="ex-badge">ex</span>}
                {isVStar && <span className="vstar-badge">VSTAR</span>}
              </span>
              <span className="active-stage">
                {pokemon.card.stage === 'basic' ? '基础' : pokemon.card.stage === 'stage1' ? 'S1' : 'S2'}
              </span>
            </div>
            <div className="active-image" style={{ backgroundColor: pokemon.card.imageColor }}>
              <div className="pokemon-sprite">{energySymbols[pokemon.card.energyType]}</div>
            </div>
            {pokemon.card.ability && (
              <div className="ability-bar">
                <span className="ability-label">特性</span>
                <span className="ability-name">{pokemon.card.ability.name}</span>
              </div>
            )}
            <div className="hp-section">
              <div className="hp-bar-container">
                <div className="hp-bar" style={{ width: `${hpPercent}%`, backgroundColor: hpColor }} />
              </div>
              <div className="hp-text">{Math.max(0, pokemon.currentHp)} / {pokemon.card.hp}</div>
            </div>
            <div className="energy-attached">
              {pokemon.attachedEnergy.map((e, i) => (
                <span key={i} className="attached-energy" title={e}>{energySymbols[e]}</span>
              ))}
              {pokemon.attachedEnergy.length === 0 && <span className="no-energy">无能量</span>}
            </div>
            {pokemon.statusCondition && (
              <div className="status-badge">{pokemon.statusCondition}</div>
            )}
          </>
        )}
      </div>

      {!isOpponent && canAttack && pokemon.card.ability && onUseAbility && !PASSIVE_ABILITIES.has(pokemon.card.ability.name) && (
        <div className="ability-panel">
          <button
            className={`ability-btn ${pokemon.abilityUsedThisTurn ? 'ability-used' : ''}`}
            onClick={() => onUseAbility()}
            disabled={pokemon.abilityUsedThisTurn}
          >
            <span className="ability-btn-label">特性</span>
            <span className="ability-btn-name">{pokemon.card.ability.name}</span>
            {pokemon.abilityUsedThisTurn && <span className="ability-btn-used">已使用</span>}
          </button>
        </div>
      )}

      {!isOpponent && canAttack && (
        <div className="attacks-panel">
          {pokemon.card.attacks.map((atk, i) => (
            <button key={i} className="attack-btn" onClick={() => onAttack?.(i)}>
              <span className="atk-cost">
                {atk.cost.map((c, j) => (
                  <span key={j}>{Array(c.amount).fill(energySymbols[c.type]).join('')}</span>
                ))}
              </span>
              <span className="atk-info">
                <span className="atk-name">{atk.name}</span>
                <span className="atk-dmg">{atk.damage}</span>
              </span>
              {atk.effect && <span className="atk-effect">{atk.effect}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
