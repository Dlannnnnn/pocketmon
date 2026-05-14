import {
  GameState, PokemonCard, EnergyCard, TrainerCard, MAX_BENCH,
} from '../types';
import {
  getBasicPokemonFromHand, setActivePokemon, placeBenchPokemon,
  attachEnergy, playTrainer, evolvePokemon, performAttack,
  canPayCost, endTurn, canEvolve,
} from './gameEngine';

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function aiSetup(state: GameState): Promise<GameState> {
  let s = { ...state };
  const basics = getBasicPokemonFromHand(s.opponent.hand);
  if (basics.length === 0) return s;

  const sorted = [...basics].sort((a, b) => {
    if (a.isEx !== b.isEx) return a.isEx ? -1 : 1;
    return b.hp - a.hp;
  });

  s = setActivePokemon(s, 'opponent', sorted[0].id);
  for (let i = 1; i < sorted.length && s.opponent.bench.length < MAX_BENCH; i++) {
    s = placeBenchPokemon(s, 'opponent', sorted[i].id);
  }
  return s;
}

export async function aiTurn(state: GameState, onUpdate: (s: GameState) => void): Promise<GameState> {
  let s = { ...state };

  await delay(500);

  s = aiEvolve(s);
  onUpdate(s);
  await delay(300);

  s = aiBench(s);
  onUpdate(s);
  await delay(300);

  s = aiAttachEnergy(s);
  onUpdate(s);
  await delay(300);

  s = aiPlayTrainers(s);
  onUpdate(s);
  await delay(400);

  s = aiAttack(s);
  onUpdate(s);
  await delay(500);

  if (s.phase !== 'game-over' && s.phase !== 'choose-active') {
    s = endTurn(s);
  }
  return s;
}

function aiEvolve(state: GameState): GameState {
  let s = state;
  const evolutions = s.opponent.hand.filter(c => c.type === 'pokemon' && (c as PokemonCard).evolvesFrom) as PokemonCard[];

  for (const evo of evolutions) {
    if (s.opponent.active && s.opponent.active.card.name === evo.evolvesFrom) {
      if (!canEvolve(s, 'opponent', s.opponent.active)) {
        s = evolvePokemon(s, 'opponent', evo.id, -1);
      }
      continue;
    }
    for (let i = 0; i < s.opponent.bench.length; i++) {
      if (s.opponent.bench[i].card.name === evo.evolvesFrom) {
        if (!canEvolve(s, 'opponent', s.opponent.bench[i])) {
          s = evolvePokemon(s, 'opponent', evo.id, i);
        }
        break;
      }
    }
  }
  return s;
}

function aiBench(state: GameState): GameState {
  let s = state;
  const basics = getBasicPokemonFromHand(s.opponent.hand);
  for (const b of basics) {
    if (s.opponent.bench.length < MAX_BENCH) {
      s = placeBenchPokemon(s, 'opponent', b.id);
    }
  }
  return s;
}

function aiAttachEnergy(state: GameState): GameState {
  let s = state;
  if (s.opponent.energyPlayedThisTurn) return s;

  const energyCards = s.opponent.hand.filter(c => c.type === 'energy') as EnergyCard[];
  if (energyCards.length === 0) return s;

  const matchingEnergy = energyCards.find(e =>
    s.opponent.active && e.energyType === s.opponent.active.card.energyType
  );
  const energyToPlay = matchingEnergy || energyCards[0];

  s = attachEnergy(s, 'opponent', energyToPlay.id, -1);
  return s;
}

function aiPlayTrainers(state: GameState): GameState {
  let s = state;
  const trainers = s.opponent.hand.filter(c => c.type === 'trainer') as TrainerCard[];

  for (const t of trainers) {
    if (s.phase === 'game-over') break;
    if (t.trainerType === 'supporter' && s.opponent.supporterPlayedThisTurn) continue;
    if (t.name === '神奇糖果') continue;

    if (t.name === '伤药') {
      if (s.opponent.active && s.opponent.active.currentHp < s.opponent.active.card.hp * 0.6) {
        s = playTrainer(s, 'opponent', t.id);
      }
      continue;
    }

    if (t.name === '巢穴球' || t.name === '好友宝芬') {
      if (s.opponent.bench.length < MAX_BENCH) {
        s = playTrainer(s, 'opponent', t.id);
      }
      continue;
    }

    if (t.name === '高级球') {
      s = playTrainer(s, 'opponent', t.id);
      continue;
    }

    if (t.name === '博士的研究' && s.opponent.hand.length <= 4) {
      s = playTrainer(s, 'opponent', t.id);
      continue;
    }

    if (t.name === '奇树') {
      s = playTrainer(s, 'opponent', t.id);
      continue;
    }

    if (t.name === '夜间担架' || t.name === '超级能量回收') {
      s = playTrainer(s, 'opponent', t.id);
      continue;
    }

    if (t.name === '替换' && s.opponent.active && s.opponent.active.currentHp < 50 && s.opponent.bench.length > 0) {
      s = playTrainer(s, 'opponent', t.id);
      continue;
    }

    if (t.name === '派帕') {
      s = playTrainer(s, 'opponent', t.id);
      continue;
    }
  }

  return s;
}

function aiAttack(state: GameState): GameState {
  let s = state;
  if (!s.opponent.active) return s;

  const attacks = s.opponent.active.card.attacks;
  let bestIdx = -1;
  let bestDamage = -1;

  for (let i = attacks.length - 1; i >= 0; i--) {
    if (canPayCost(s.opponent.active.attachedEnergy, attacks[i].cost)) {
      if (attacks[i].damage > bestDamage) {
        bestDamage = attacks[i].damage;
        bestIdx = i;
      }
    }
  }

  if (bestIdx >= 0) {
    s = performAttack(s, 'opponent', bestIdx);
  }

  return s;
}
