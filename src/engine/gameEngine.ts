import {
  GameState, PlayerState, Card, PokemonCard, EnergyCard,
  TrainerCard, ActivePokemon, Deck, EnergyType, EnergyCost,
  MAX_BENCH, PRIZE_COUNT,
} from '../types';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function tagCards(cards: Card[]): Card[] {
  return cards.map(c => ({ ...c, id: `${c.id}-${uid()}` }));
}

export function createInitialState(playerDeck: Deck, opponentDeck: Deck): GameState {
  const pCards = shuffle(tagCards(playerDeck.cards));
  const oCards = shuffle(tagCards(opponentDeck.cards));

  const makePlayer = (name: string, cards: Card[]): PlayerState => {
    const hand = cards.slice(0, 7);
    let deck = cards.slice(7);
    const prizes = deck.slice(0, PRIZE_COUNT);
    deck = deck.slice(PRIZE_COUNT);

    return {
      name, deck, hand,
      active: null, bench: [], discard: [], prizes,
      energyPlayedThisTurn: false,
      supporterPlayedThisTurn: false,
      vstarUsed: false,
    };
  };

  return {
    player: makePlayer('你', pCards),
    opponent: makePlayer('对手', oCards),
    turn: 0,
    currentTurn: 'player',
    phase: 'setup',
    winner: null,
    log: ['对战开始！请选择你的出战宝可梦。'],
    selectedAttack: null,
  };
}

export function getBasicPokemonFromHand(hand: Card[]): PokemonCard[] {
  return hand.filter(c => c.type === 'pokemon' && c.stage === 'basic') as PokemonCard[];
}

export function hasBasicInHand(hand: Card[]): boolean {
  return hand.some(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'basic');
}

export function performMulligan(state: GameState, side: 'player' | 'opponent'): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  const opponentSide = side === 'player' ? 'opponent' : 'player';
  const opponent = { ...(opponentSide === 'player' ? s.player : s.opponent) };

  const deck = [...player.deck, ...player.hand];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  const hand = deck.slice(0, 7);
  player.deck = deck.slice(7);
  player.hand = hand;

  if (opponent.deck.length > 0) {
    const bonusCard = opponent.deck.shift()!;
    opponent.hand = [...opponent.hand, bonusCard];
  }

  s.log = [...s.log, `${player.name}手牌中没有基础宝可梦，重新抽牌！${opponent.name}额外抽1张卡。`];

  if (side === 'player') { s.player = player; s.opponent = opponent; }
  else { s.opponent = player; s.player = opponent; }

  return s;
}

export function setActivePokemon(state: GameState, side: 'player' | 'opponent', cardId: string): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  const hand = [...player.hand];

  const idx = hand.findIndex(c => c.id === cardId);
  if (idx === -1) return state;
  const card = hand[idx] as PokemonCard;
  hand.splice(idx, 1);

  player.active = { card, currentHp: card.hp, attachedEnergy: [], damageCounters: 0, turnPlaced: s.turn };
  player.hand = hand;

  if (side === 'player') s.player = player; else s.opponent = player;
  s.log = [...s.log, `${player.name}派出了${card.name}${card.isEx ? ' ex' : card.isVStar ? ' VSTAR' : ''}！`];
  return s;
}

export function placeBenchPokemon(state: GameState, side: 'player' | 'opponent', cardId: string): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  if (player.bench.length >= MAX_BENCH) return state;

  const hand = [...player.hand];
  const idx = hand.findIndex(c => c.id === cardId);
  if (idx === -1) return state;
  const card = hand[idx] as PokemonCard;
  hand.splice(idx, 1);

  player.hand = hand;
  player.bench = [...player.bench, { card, currentHp: card.hp, attachedEnergy: [], damageCounters: 0, turnPlaced: s.turn }];
  if (side === 'player') s.player = player; else s.opponent = player;
  return s;
}

export function drawCard(state: GameState, side: 'player' | 'opponent'): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };

  if (player.deck.length === 0) {
    s.winner = side === 'player' ? 'opponent' : 'player';
    s.phase = 'game-over';
    s.log = [...s.log, `${player.name}的牌库已空！${s.winner === 'player' ? '你' : '对手'}获胜！`];
    if (side === 'player') s.player = player; else s.opponent = player;
    return s;
  }

  const deck = [...player.deck];
  const hand = [...player.hand];
  const drawn = deck.shift()!;
  hand.push(drawn);
  player.deck = deck;
  player.hand = hand;
  if (side === 'player') s.player = player; else s.opponent = player;

  if (side === 'player') {
    s.log = [...s.log, `你抽到了「${drawn.name}」（剩余牌库 ${deck.length} 张）`];
  } else {
    s.log = [...s.log, `对手抽了1张卡（剩余牌库 ${deck.length} 张）`];
  }
  return s;
}

export function canPayCost(attachedEnergy: EnergyType[], cost: EnergyCost[]): boolean {
  const pool = [...attachedEnergy];
  for (const c of cost) {
    if (c.type === 'colorless') {
      if (pool.length < c.amount) return false;
      for (let i = 0; i < c.amount; i++) pool.pop();
    } else {
      let found = 0;
      for (let i = pool.length - 1; i >= 0; i--) {
        if (pool[i] === c.type) {
          pool.splice(i, 1);
          found++;
          if (found >= c.amount) break;
        }
      }
      if (found < c.amount) return false;
    }
  }
  return true;
}

export function attachEnergy(state: GameState, side: 'player' | 'opponent', energyCardId: string, targetIdx: number): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  if (player.energyPlayedThisTurn) return state;

  const hand = [...player.hand];
  const eIdx = hand.findIndex(c => c.id === energyCardId);
  if (eIdx === -1) return state;
  const eCard = hand[eIdx] as EnergyCard;
  hand.splice(eIdx, 1);
  player.hand = hand;

  if (targetIdx === -1 && player.active) {
    player.active = { ...player.active, attachedEnergy: [...player.active.attachedEnergy, eCard.energyType] };
  } else if (targetIdx >= 0 && targetIdx < player.bench.length) {
    const bench = [...player.bench];
    bench[targetIdx] = { ...bench[targetIdx], attachedEnergy: [...bench[targetIdx].attachedEnergy, eCard.energyType] };
    player.bench = bench;
  }

  player.energyPlayedThisTurn = true;
  if (side === 'player') s.player = player; else s.opponent = player;

  const targetName = targetIdx === -1 ? player.active?.card.name : player.bench[targetIdx]?.card.name;
  s.log = [...s.log, `${player.name}将${eCard.name}附给了${targetName || '宝可梦'}`];
  return s;
}

export function checkTrainerPlayable(state: GameState, side: 'player' | 'opponent', cardId: string): string | null {
  const player = side === 'player' ? state.player : state.opponent;
  const card = player.hand.find(c => c.id === cardId) as TrainerCard | undefined;
  if (!card) return '找不到这张卡';
  if (card.trainerType === 'supporter' && player.supporterPlayedThisTurn) return '每回合只能使用1张支援者卡';
  if (card.trainerType === 'supporter' && state.turn === 1 && side === state.currentTurn) return '先手第1回合不能使用支援者卡';

  if (card.name === '神奇糖果') {
    const hand = player.hand;
    const stage2Cards = hand.filter(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'stage2') as PokemonCard[];
    if (stage2Cards.length === 0) return '手牌中没有Stage2宝可梦，无法使用神奇糖果';
    const allCards: Card[] = [...player.hand, ...player.deck, ...player.discard];
    if (player.active) allCards.push(player.active.card);
    for (const b of player.bench) allCards.push(b.card);
    const hasBasicTarget = stage2Cards.some(s2 => {
      const basicName = findBasicForStage2(s2, allCards);
      if (!basicName) return false;
      const onField = [player.active, ...player.bench].filter(Boolean) as ActivePokemon[];
      return onField.some(p => p.card.stage === 'basic' && p.card.name === basicName);
    });
    if (!hasBasicTarget) return '场上没有可以跳级进化的基础宝可梦';
  }

  if (card.name === '反击捕捉器') {
    const opp = side === 'player' ? state.opponent : state.player;
    if (player.prizes.length <= opp.prizes.length) return '己方奖赏卡不多于对手，无法使用反击捕捉器';
    if (!opp.active || opp.bench.length === 0) return '对手没有后备席宝可梦可以拉上前场';
  }

  if (card.name === '对战会员通行证') {
    if (state.turn > 2) return '对战会员通行证只能在双方最初的回合使用';
    if (player.bench.length >= MAX_BENCH) return '后备席已满，无法放置宝可梦';
    const hasBasicInDeck = player.deck.some(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'basic');
    if (!hasBasicInDeck) return '牌库中没有基础宝可梦';
  }

  if (card.name === '友好宝芬' || card.name === '巢穴球') {
    if (player.bench.length >= MAX_BENCH) return '后备席已满，无法放置宝可梦';
    const hasBasicInDeck = player.deck.some(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'basic');
    if (!hasBasicInDeck) return '牌库中没有基础宝可梦';
  }

  if (card.name === '老大的指令') {
    const opp = side === 'player' ? state.opponent : state.player;
    if (!opp.active || opp.bench.length === 0) return '对手没有后备席宝可梦可以拉上前场';
  }

  if (card.name === '宝可梦交替' || card.name === '交替推车' || card.name === '离洞绳') {
    if (!player.active || player.bench.length === 0) return '没有后备席宝可梦可以替换';
  }

  if (card.name === '高级球') {
    if (player.hand.length < 3) return '手牌不足3张（需弃2张+高级球本身），无法使用';
  }

  if (card.name === '大地容器' || card.name === '放逐吸尘器') {
    if (player.hand.length < 2) return '手牌不足2张（需弃1张+卡牌本身），无法使用';
  }

  if (card.name === '秘密箱') {
    if (player.hand.length < 4) return '手牌不足4张（需弃3张+秘密箱本身），无法使用';
  }

  if (card.name === '交错切换机') {
    const crossCount = player.hand.filter(c => c.type === 'trainer' && c.name === '交错切换机').length;
    if (crossCount < 2) return '「交错切换机」必须同时使用2张，手牌中只有1张';
    if (!player.active || player.bench.length === 0) return '没有后备席宝可梦可以替换';
    const opp = side === 'player' ? state.opponent : state.player;
    if (!opp.active || opp.bench.length === 0) return '对手没有后备席宝可梦可以拉上前场';
  }

  return null;
}

export function playTrainer(state: GameState, side: 'player' | 'opponent', cardId: string): GameState {
  let s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  const hand = [...player.hand];
  const idx = hand.findIndex(c => c.id === cardId);
  if (idx === -1) return state;
  const card = hand[idx] as TrainerCard;

  if (card.trainerType === 'supporter' && player.supporterPlayedThisTurn) return state;
  if (card.trainerType === 'supporter' && s.turn === 1 && side === s.currentTurn) return state;

  hand.splice(idx, 1);
  player.hand = hand;
  player.discard = [...player.discard, card];
  if (card.trainerType === 'supporter') player.supporterPlayedThisTurn = true;
  if (side === 'player') s.player = player; else s.opponent = player;

  const before = { ...s };
  const bPlayer = side === 'player' ? before.player : before.opponent;
  const bOpponent = side === 'player' ? before.opponent : before.player;

  s = card.effectFn(s, side);

  const aPlayer = side === 'player' ? s.player : s.opponent;
  const aOpponent = side === 'player' ? s.opponent : s.player;

  const effects: string[] = [];
  const handDiff = aPlayer.hand.length - bPlayer.hand.length;
  const deckDiff = bPlayer.deck.length - aPlayer.deck.length;
  const benchDiff = aPlayer.bench.length - bPlayer.bench.length;
  const discardDiff = aPlayer.discard.length - bPlayer.discard.length;
  const oppBenchSwapped = bOpponent.active?.card.name !== aOpponent.active?.card.name;

  if (benchDiff > 0) effects.push(`${benchDiff}只宝可梦放至后备席`);
  if (handDiff > 0) effects.push(`抽了${handDiff}张卡`);
  if (handDiff < -1) effects.push(`弃掉了${Math.abs(handDiff + 1)}张手牌`);
  if (deckDiff > 0 && handDiff <= 0 && benchDiff <= 0) effects.push(`从牌库检索了卡牌`);
  if (oppBenchSwapped) effects.push(`对手的${aOpponent.active?.card.name}被拉上前场`);

  const activeChanged = bPlayer.active?.card.name !== aPlayer.active?.card.name;
  if (activeChanged && bPlayer.active && aPlayer.active) {
    if (aPlayer.active.card.stage === 'stage2' || aPlayer.active.card.stage === 'stage1') {
      effects.push(`${aPlayer.active.card.name}完成进化`);
    } else {
      effects.push(`${aPlayer.active.card.name}上场`);
    }
  }

  if (aPlayer.active && bPlayer.active && aPlayer.active.currentHp > bPlayer.active.currentHp) {
    effects.push(`恢复了${aPlayer.active.currentHp - bPlayer.active.currentHp}HP`);
  }

  const energyBefore = [bPlayer.active, ...bPlayer.bench].reduce((s, p) => s + (p?.attachedEnergy.length || 0), 0);
  const energyAfter = [aPlayer.active, ...aPlayer.bench].reduce((s, p) => s + (p?.attachedEnergy.length || 0), 0);
  if (energyAfter > energyBefore) effects.push(`附加了${energyAfter - energyBefore}个能量`);

  const effectStr = effects.length > 0 ? `（${effects.join('，')}）` : '';
  s.log = [...s.log, `${player.name}使用了${card.name}！${effectStr}`];
  return s;
}

export function canEvolve(state: GameState, _side: 'player' | 'opponent', target: ActivePokemon): string | null {
  if (state.turn <= 2) {
    return '双方首回合禁止进化';
  }
  if (target.turnPlaced !== undefined && target.turnPlaced === state.turn) {
    return '刚上场的宝可梦本回合不能进化';
  }
  if (target.turnEvolved !== undefined && target.turnEvolved === state.turn) {
    return '已经进化过的宝可梦本回合不能再进化';
  }
  return null;
}

export function evolvePokemon(state: GameState, side: 'player' | 'opponent', handCardId: string, targetIdx: number): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  const hand = [...player.hand];
  const cardIdx = hand.findIndex(c => c.id === handCardId);
  if (cardIdx === -1) return state;
  const evoCard = hand[cardIdx] as PokemonCard;

  let target: ActivePokemon | null = null;
  if (targetIdx === -1) {
    target = player.active;
  } else if (targetIdx >= 0 && targetIdx < player.bench.length) {
    target = player.bench[targetIdx];
  }

  if (!target || target.card.name !== evoCard.evolvesFrom) return state;

  hand.splice(cardIdx, 1);
  const evolved: ActivePokemon = {
    ...target,
    card: evoCard,
    currentHp: target.currentHp + (evoCard.hp - target.card.hp),
    statusCondition: undefined,
    turnEvolved: s.turn,
  };

  player.hand = hand;
  if (targetIdx === -1) {
    player.active = evolved;
  } else {
    const bench = [...player.bench];
    bench[targetIdx] = evolved;
    player.bench = bench;
  }

  if (side === 'player') s.player = player; else s.opponent = player;
  const suffix = evoCard.isEx ? ' ex' : evoCard.isVStar ? ' VSTAR' : '';
  s.log = [...s.log, `${target.card.name}进化为${evoCard.name}${suffix}！`];
  return s;
}

const EVOLUTION_CHAINS: Record<string, string> = {
  '比比鸟': '波波',
  '始祖小鸟': '始祖大鸟',
  '奇鲁莉安': '拉鲁拉丝',
  '火恐龙': '小火龙',
  '多龙奇': '多龙梅西亚',
  '彷徨夜灵': '夜巡灵',
  '冻脊龙': '凉脊龙',
};

export function findBasicForStage2(stage2: PokemonCard, allCards: Card[]): string | undefined {
  const stage1Name = stage2.evolvesFrom;
  if (!stage1Name) return undefined;

  const stage1Card = allCards.find(c => c.type === 'pokemon' && (c as PokemonCard).name === stage1Name) as PokemonCard | undefined;
  if (stage1Card?.evolvesFrom) return stage1Card.evolvesFrom;

  if (EVOLUTION_CHAINS[stage1Name]) return EVOLUTION_CHAINS[stage1Name];

  return undefined;
}

export function rareCandyEvolve(state: GameState, side: 'player' | 'opponent'): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  const hand = [...player.hand];

  const stage2Cards = hand.filter(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'stage2') as PokemonCard[];
  if (stage2Cards.length === 0) return state;

  const allCards: Card[] = [...player.hand, ...player.deck, ...player.discard];
  if (player.active) allCards.push(player.active.card);
  for (const b of player.bench) allCards.push(b.card);

  for (const stage2 of stage2Cards) {
    const basicName = findBasicForStage2(stage2, allCards);

    const isBasicTarget = (pokemon: ActivePokemon): boolean => {
      if (pokemon.card.stage !== 'basic') return false;
      if (basicName) return pokemon.card.name === basicName;
      return false;
    };

    if (player.active && isBasicTarget(player.active)) {
      const prevName = player.active.card.name;
      const cardIdx = hand.findIndex(c => c.id === stage2.id);
      hand.splice(cardIdx, 1);
      player.active = {
        ...player.active,
        card: stage2,
        currentHp: player.active.currentHp + (stage2.hp - player.active.card.hp),
        statusCondition: undefined,
        turnEvolved: s.turn,
      };
      player.hand = hand;
      if (side === 'player') s.player = player; else s.opponent = player;
      s.log = [...s.log, `使用神奇糖果！${prevName}跳过Stage1，直接进化为${stage2.name}！`];
      return s;
    }

    for (let i = 0; i < player.bench.length; i++) {
      if (isBasicTarget(player.bench[i])) {
        const prevName = player.bench[i].card.name;
        const cardIdx = hand.findIndex(c => c.id === stage2.id);
        hand.splice(cardIdx, 1);
        const bench = [...player.bench];
        bench[i] = {
          ...bench[i],
          card: stage2,
          currentHp: bench[i].currentHp + (stage2.hp - bench[i].card.hp),
          statusCondition: undefined,
          turnEvolved: s.turn,
        };
        player.hand = hand;
        player.bench = bench;
        if (side === 'player') s.player = player; else s.opponent = player;
        s.log = [...s.log, `使用神奇糖果！${prevName}跳过Stage1，直接进化为${stage2.name}！`];
        return s;
      }
    }
  }

  return state;
}

export function performAttack(state: GameState, attackerSide: 'player' | 'opponent', attackIdx: number): GameState {
  let s = { ...state };
  const attacker = attackerSide === 'player' ? s.player : s.opponent;
  const defenderSide = attackerSide === 'player' ? 'opponent' : 'player';

  if (!attacker.active) return state;
  if (s.turn === 1) return state;
  const attack = attacker.active.card.attacks[attackIdx];
  if (!attack) return state;
  if (!canPayCost(attacker.active.attachedEnergy, attack.cost)) return state;

  const defender = defenderSide === 'player' ? { ...s.player } : { ...s.opponent };
  if (!defender.active) return state;

  let damage = attack.damage;
  if (defender.active.card.weakness === attacker.active.card.energyType) {
    damage *= 2;
  }
  if (defender.active.card.resistance === attacker.active.card.energyType) {
    damage -= 30;
  }
  damage = Math.max(0, damage);

  const defActive = { ...defender.active };
  defActive.currentHp -= damage;
  defender.active = defActive;
  if (defenderSide === 'player') s.player = defender; else s.opponent = defender;

  const weaknessText = defender.active.card.weakness === attacker.active.card.energyType ? '（弱点×2！）' : '';
  s.log = [...s.log, `${attacker.active.card.name}使用了${attack.name}！造成${damage}点伤害${weaknessText}`];

  if (attack.effectFn) {
    s = attack.effectFn(s, attackerSide);
  }

  if (defActive.currentHp <= 0) {
    s = handleKnockout(s, defenderSide, attackerSide);
  }

  return s;
}

function handleKnockout(state: GameState, knockedOutSide: 'player' | 'opponent', winnerSide: 'player' | 'opponent'): GameState {
  const s = { ...state };
  const loser = knockedOutSide === 'player' ? { ...s.player } : { ...s.opponent };
  const winner = winnerSide === 'player' ? { ...s.player } : { ...s.opponent };

  const koMon = loser.active;
  if (!koMon) return s;

  const koName = koMon.card.name;
  const prizesTaken = koMon.card.prizeValue || 1;
  s.log = [...s.log, `${koName}被击倒了！`];

  loser.discard = [...loser.discard, koMon.card];
  loser.active = null;

  const newPrizes = [...winner.prizes];
  const takenCards: Card[] = [];
  for (let i = 0; i < prizesTaken && newPrizes.length > 0; i++) {
    takenCards.push(newPrizes.shift()!);
  }
  winner.hand = [...winner.hand, ...takenCards];
  winner.prizes = newPrizes;

  if (prizesTaken > 1) {
    s.log = [...s.log, `${winner.name}获得了${takenCards.length}张奖赏卡！（EX/VSTAR击倒）`];
  } else {
    s.log = [...s.log, `${winner.name}获得了${takenCards.length}张奖赏卡！`];
  }

  if (winner.prizes.length === 0) {
    s.winner = winnerSide;
    s.phase = 'game-over';
    s.log = [...s.log, `${winner.name}取得了所有奖赏卡！${winner.name}获胜！`];
  } else if (loser.bench.length > 0) {
    if (knockedOutSide === 'player' && loser.bench.length > 1) {
      s.phase = 'choose-active';
      s.log = [...s.log, `请选择1只后备席宝可梦出战！`];
    } else {
      const bench = [...loser.bench];
      loser.active = bench.shift()!;
      loser.bench = bench;
      s.log = [...s.log, `${loser.active.card.name}被派上场！`];
    }
  } else {
    s.winner = winnerSide;
    s.phase = 'game-over';
    s.log = [...s.log, `${loser.name}没有可用的宝可梦了！${winner.name}获胜！`];
  }

  if (knockedOutSide === 'player') { s.player = loser; } else { s.opponent = loser; }
  if (winnerSide === 'player') { s.player = winner; } else { s.opponent = winner; }

  return s;
}

export function chooseNewActive(state: GameState, side: 'player' | 'opponent', benchIdx: number): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  const bench = [...player.bench];
  if (benchIdx < 0 || benchIdx >= bench.length) return state;

  player.active = bench[benchIdx];
  bench.splice(benchIdx, 1);
  player.bench = bench;

  if (side === 'player') s.player = player; else s.opponent = player;
  s.log = [...s.log, `${player.active!.card.name}被派上场！`];

  if (s.phase === 'choose-active') {
    s.currentTurn = 'player';
    s.phase = 'main';
    s.log = [...s.log, `--- 第${s.turn + 1}回合 (你的回合) ---`];
    s.turn += 1;
    const p = side === 'player' ? { ...s.player } : { ...s.opponent };
    p.energyPlayedThisTurn = false;
    p.supporterPlayedThisTurn = false;
    if (p.deck.length > 0) {
      const deck = [...p.deck];
      const hand = [...p.hand];
      const drawn = deck.shift()!;
      hand.push(drawn);
      p.deck = deck;
      p.hand = hand;
      if (side === 'player') {
        s.log = [...s.log, `你抽到了「${drawn.name}」（剩余牌库 ${deck.length} 张）`];
      } else {
        s.log = [...s.log, `对手抽了1张卡（剩余牌库 ${deck.length} 张）`];
      }
    }
    if (side === 'player') s.player = p; else s.opponent = p;
  }
  return s;
}

export function startTurn(state: GameState): GameState {
  let s = { ...state };
  const side = s.currentTurn;
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  player.energyPlayedThisTurn = false;
  player.supporterPlayedThisTurn = false;
  if (player.active) player.active = { ...player.active, abilityUsedThisTurn: false };
  player.bench = player.bench.map(b => ({ ...b, abilityUsedThisTurn: false }));
  if (side === 'player') s.player = player; else s.opponent = player;

  s.turn += 1;
  s.phase = 'draw';
  s.log = [...s.log, `--- 第${s.turn}回合 (${side === 'player' ? '你' : '对手'}的回合) ---`];

  s = drawCard(s, side);
  if (s.phase !== 'game-over') {
    s.phase = 'main';
  }
  return s;
}

export function endTurn(state: GameState): GameState {
  const s = { ...state };
  s.currentTurn = s.currentTurn === 'player' ? 'opponent' : 'player';
  s.phase = 'between-turns';
  s.selectedAttack = null;
  return s;
}

export function switchActive(state: GameState, side: 'player' | 'opponent', benchIdx: number): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  if (!player.active || player.bench.length <= benchIdx) return state;

  const bench = [...player.bench];
  const newActive = bench[benchIdx];
  bench[benchIdx] = player.active;
  player.active = newActive;
  player.bench = bench;

  if (side === 'player') s.player = player; else s.opponent = player;
  s.log = [...s.log, `${bench[benchIdx].card.name}退回备战区！${newActive.card.name}上场！`];
  return s;
}

export function retreat(state: GameState, side: 'player' | 'opponent', benchIdx: number): GameState {
  const s = { ...state };
  const player = { ...(side === 'player' ? s.player : s.opponent) };
  if (!player.active || player.bench.length <= benchIdx) return state;

  const retreatCost = player.active.card.retreatCost;
  if (player.active.attachedEnergy.length < retreatCost) return state;

  const active = { ...player.active, attachedEnergy: [...player.active.attachedEnergy] };
  for (let i = 0; i < retreatCost; i++) active.attachedEnergy.pop();

  const bench = [...player.bench];
  const newActive = bench[benchIdx];
  bench[benchIdx] = active;
  player.active = newActive;
  player.bench = bench;

  if (side === 'player') s.player = player; else s.opponent = player;
  s.log = [...s.log, `${active.card.name}撤退！${newActive.card.name}上场！`];
  return s;
}
