import React from 'react';
import { GameState, PokemonCard } from '../types';
import { getBasicPokemonFromHand } from '../engine/gameEngine';
import { CardView } from './CardView';
import { cardImages } from '../data/cardImages';

interface Props {
  state: GameState;
  onSelectActive: (cardId: string) => void;
  onFinishSetup: () => void;
  onMulligan: () => void;
}

export const SetupPhase: React.FC<Props> = ({ state, onSelectActive, onFinishSetup, onMulligan }) => {
  const hasActive = state.player.active !== null;
  const basics = getBasicPokemonFromHand(state.player.hand);
  const noBasics = basics.length === 0 && !hasActive;

  return (
    <div className="setup-screen">
      <div className="setup-content">
        <h2>选择出战宝可梦</h2>
        <p>从手牌中选择一只基础宝可梦作为先锋（其余基础宝可梦自动上后备席）</p>

        {noBasics && (
          <div className="mulligan-notice">
            <div className="mulligan-icon">⚠️</div>
            <div className="mulligan-text">
              <h3>手牌中没有基础宝可梦！</h3>
              <p>按照规则，你需要将手牌洗回牌库并重新抽取7张。对手将额外抽1张卡作为补偿。</p>
            </div>
            <button className="mulligan-btn" onClick={onMulligan}>
              重新抽牌（Mulligan）
            </button>
          </div>
        )}

        <div className="setup-hand">
          {state.player.hand.map(card => {
            const isBasic = card.type === 'pokemon' && (card as PokemonCard).stage === 'basic';
            return (
              <CardView
                key={card.id}
                card={card}
                onClick={isBasic && !hasActive ? () => onSelectActive(card.id) : undefined}
                disabled={!isBasic || hasActive}
                highlight={isBasic && !hasActive}
              />
            );
          })}
        </div>

        {hasActive && (
          <div className="setup-active-preview">
            <div className="setup-lineup">
              <div className="setup-lineup-section">
                <div className="setup-lineup-label">⚔️ 出战</div>
                <div className="setup-pokemon-card">
                  {(() => {
                    const p = state.player.active!;
                    const img = p.card.cardImage || cardImages[p.card.name];
                    return (
                      <div className="setup-pokemon-item active-highlight">
                        {img ? <img src={img} alt={p.card.name} draggable={false} /> : (
                          <div className="setup-pokemon-placeholder" style={{ background: p.card.imageColor }}>
                            {p.card.name}
                          </div>
                        )}
                        <div className="setup-pokemon-info">
                          <span className="setup-pokemon-name">
                            {p.card.name}
                            {p.card.isEx && <span className="ex-badge">ex</span>}
                            {p.card.isVStar && <span className="vstar-badge">VS</span>}
                          </span>
                          <span className="setup-pokemon-hp">HP {p.card.hp}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
              {state.player.bench.length > 0 && (
                <div className="setup-lineup-section">
                  <div className="setup-lineup-label">🛡️ 后备席 ({state.player.bench.length})</div>
                  <div className="setup-bench-cards">
                    {state.player.bench.map((b, i) => {
                      const img = b.card.cardImage || cardImages[b.card.name];
                      return (
                        <div key={i} className="setup-pokemon-item">
                          {img ? <img src={img} alt={b.card.name} draggable={false} /> : (
                            <div className="setup-pokemon-placeholder" style={{ background: b.card.imageColor }}>
                              {b.card.name}
                            </div>
                          )}
                          <div className="setup-pokemon-info">
                            <span className="setup-pokemon-name">{b.card.name}</span>
                            <span className="setup-pokemon-hp">HP {b.card.hp}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <button className="start-btn" onClick={onFinishSetup}>
              准备就绪 — 开始对战！
            </button>
          </div>
        )}

        {state.log.length > 1 && (
          <div className="setup-log">
            {state.log.slice(1).map((msg, i) => (
              <div key={i} className="setup-log-entry">{msg}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
