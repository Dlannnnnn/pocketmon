import { useState, useCallback, useRef, useEffect } from 'react';
import { GameState, Deck, PokemonCard, MAX_BENCH } from '../types';
import {
  createInitialState, setActivePokemon, placeBenchPokemon,
  attachEnergy, playTrainer, evolvePokemon,
  performAttack, endTurn, startTurn, retreat, switchActive, chooseNewActive,
  getBasicPokemonFromHand, hasBasicInHand, performMulligan,
} from '../engine/gameEngine';
import { aiSetup, aiTurn } from '../engine/ai';

export function useGame() {
  const [state, setState] = useState<GameState | null>(null);
  const [playerDeck, setPlayerDeck] = useState<Deck | null>(null);
  const aiRunning = useRef(false);

  const startGame = useCallback((pDeck: Deck, oDeck: Deck) => {
    setPlayerDeck(pDeck);
    setState(createInitialState(pDeck, oDeck));
  }, []);

  const doMulligan = useCallback(() => {
    setState(prev => {
      if (!prev) return prev;
      return performMulligan(prev, 'player');
    });
  }, []);

  const selectActive = useCallback((cardId: string) => {
    setState(prev => {
      if (!prev) return prev;
      let s = setActivePokemon(prev, 'player', cardId);
      const basics = getBasicPokemonFromHand(s.player.hand);
      for (const b of basics) {
        if (s.player.bench.length < MAX_BENCH) {
          s = placeBenchPokemon(s, 'player', b.id);
        }
      }
      return s;
    });
  }, []);

  const finishSetup = useCallback(async () => {
    await new Promise(r => setTimeout(r, 100));
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };

      while (!hasBasicInHand(s.opponent.hand)) {
        s = performMulligan(s, 'opponent');
      }

      const basics = getBasicPokemonFromHand(s.opponent.hand);
      const sorted = [...basics].sort((a, b) => {
        if (a.isEx !== b.isEx) return a.isEx ? -1 : 1;
        return b.hp - a.hp;
      });
      s = setActivePokemon(s, 'opponent', sorted[0].id);
      for (let i = 1; i < sorted.length && s.opponent.bench.length < MAX_BENCH; i++) {
        s = placeBenchPokemon(s, 'opponent', sorted[i].id);
      }

      s = startTurn(s);
      return s;
    });
  }, []);

  const doPlaceBench = useCallback((cardId: string) => {
    setState(prev => prev ? placeBenchPokemon(prev, 'player', cardId) : prev);
  }, []);

  const doRecoverFromDiscard = useCallback((trainerCardId: string, pickedCardIds: string[]) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];
      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.discard = [...player.discard, tCard];

      const disc = [...player.discard];
      const recovered: string[] = [];
      for (const pid of pickedCardIds) {
        const di = disc.findIndex(c => c.id === pid);
        if (di !== -1) {
          const [card] = disc.splice(di, 1);
          hand.push(card);
          recovered.push(card.name);
        }
      }
      player.hand = hand;
      player.discard = disc;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${recovered.length > 0 ? recovered.join('、') + '回收到手牌' : '无可用目标'}）`];
      return s;
    });
  }, []);

  const doRecoverToDeck = useCallback((trainerCardId: string, pickedCardIds: string[]) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];
      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.discard = [...player.discard, tCard];

      const disc = [...player.discard];
      const deck = [...player.deck];
      const recovered: string[] = [];
      for (const pid of pickedCardIds) {
        const di = disc.findIndex(c => c.id === pid);
        if (di !== -1) {
          const [card] = disc.splice(di, 1);
          deck.push(card);
          recovered.push(card.name);
        }
      }
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      player.hand = hand;
      player.discard = disc;
      player.deck = deck;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${recovered.length > 0 ? recovered.join('、') + '放回牌库' : '无可用目标'}）`];
      return s;
    });
  }, []);

  const doAttachEnergy = useCallback((energyCardId: string, targetIdx: number) => {
    setState(prev => prev ? attachEnergy(prev, 'player', energyCardId, targetIdx) : prev);
  }, []);

  const doPlayTrainer = useCallback((cardId: string) => {
    setState(prev => prev ? playTrainer(prev, 'player', cardId) : prev);
  }, []);

  const doReturnToHand = useCallback((trainerCardId: string, targetIdx: number) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];
      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.discard = [...player.discard, tCard];
      player.supporterPlayedThisTurn = true;

      let returnedName = '';
      if (targetIdx === -1 && player.active) {
        returnedName = player.active.card.name;
        hand.push(player.active.card);
        if (player.bench.length > 0) {
          const bench = [...player.bench];
          player.active = bench.shift()!;
          player.bench = bench;
        } else {
          player.active = null;
        }
      } else if (targetIdx >= 0 && targetIdx < player.bench.length) {
        const bench = [...player.bench];
        const target = bench[targetIdx];
        returnedName = target.card.name;
        hand.push(target.card);
        bench.splice(targetIdx, 1);
        player.bench = bench;
      }

      player.hand = hand;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${returnedName}放回手牌）`];
      return s;
    });
  }, []);

  const doBossOrder = useCallback((trainerCardId: string, benchIdx: number) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];
      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.hand = hand;
      player.discard = [...player.discard, tCard];
      player.supporterPlayedThisTurn = true;
      s.player = player;

      const opp = { ...s.opponent };
      if (opp.active && opp.bench.length > benchIdx) {
        const bench = [...opp.bench];
        const target = bench[benchIdx];
        bench[benchIdx] = opp.active;
        opp.active = target;
        opp.bench = bench;
      }
      s.opponent = opp;
      s.log = [...s.log, `你使用了${tCard.name}！（对手的${opp.active?.card.name}被拉上前场）`];
      return s;
    });
  }, []);

  const doCrossSwitcher = useCallback((cardId1: string, cardId2: string, oppBenchIdx: number, myBenchIdx: number) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];

      const idx1 = hand.findIndex(c => c.id === cardId1);
      if (idx1 === -1) return prev;
      const card1 = hand[idx1];
      hand.splice(idx1, 1);
      const idx2 = hand.findIndex(c => c.id === cardId2);
      if (idx2 === -1) return prev;
      const card2 = hand[idx2];
      hand.splice(idx2, 1);
      player.discard = [...player.discard, card1, card2];
      player.hand = hand;
      s.player = player;

      const opp = { ...s.opponent };
      if (opp.active && opp.bench.length > oppBenchIdx) {
        const oppBench = [...opp.bench];
        const oppTarget = oppBench[oppBenchIdx];
        oppBench[oppBenchIdx] = opp.active;
        opp.active = oppTarget;
        opp.bench = oppBench;
      }
      s.opponent = opp;

      const p2 = { ...s.player };
      if (p2.active && p2.bench.length > myBenchIdx) {
        const myBench = [...p2.bench];
        const myTarget = myBench[myBenchIdx];
        myBench[myBenchIdx] = p2.active;
        p2.active = myTarget;
        p2.bench = myBench;
      }
      s.player = p2;

      s.log = [...s.log, `你使用了2张交错切换机！（对手的${opp.active?.card.name}被拉上前场，${s.player.active?.card.name}替换出战）`];
      return s;
    });
  }, []);

  const doDiscardThenSearch = useCallback((trainerCardId: string, discardIds: string[], searchIds: string[]) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];

      const tIdx = hand.findIndex(c => c.id === trainerCardId);
      if (tIdx === -1) return prev;
      const tCard = hand[tIdx];
      hand.splice(tIdx, 1);
      const disc = [...player.discard, tCard];
      if ((tCard as import('../types').TrainerCard).trainerType === 'supporter') player.supporterPlayedThisTurn = true;

      const discarded: string[] = [];
      for (const did of discardIds) {
        const hi = hand.findIndex(c => c.id === did);
        if (hi !== -1) { discarded.push(hand[hi].name); disc.push(hand.splice(hi, 1)[0]); }
      }

      const deck = [...player.deck];
      const found: string[] = [];
      for (const sid of searchIds) {
        const di = deck.findIndex(c => c.id === sid);
        if (di !== -1) { found.push(deck[di].name); hand.push(deck.splice(di, 1)[0]); }
      }

      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      player.hand = hand; player.deck = deck; player.discard = disc;
      s.player = player;
      const parts: string[] = [];
      if (discarded.length) parts.push(`弃掉${discarded.join('、')}`);
      if (found.length) parts.push(`${found.join('、')}加入手牌`);
      s.log = [...s.log, `你使用了${tCard.name}！（${parts.join('，') || '无效果'}）`];
      return s;
    });
  }, []);

  const doSearchDeckToHand = useCallback((trainerCardId: string, pickedCardIds: string[]) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];
      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.discard = [...player.discard, tCard];
      player.supporterPlayedThisTurn = (tCard as import('../types').TrainerCard).trainerType === 'supporter' ? true : player.supporterPlayedThisTurn;

      const deck = [...player.deck];
      const found: string[] = [];
      for (const pid of pickedCardIds) {
        const di = deck.findIndex(c => c.id === pid);
        if (di !== -1) {
          const [card] = deck.splice(di, 1);
          hand.push(card);
          found.push(card.name);
        }
      }
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      player.hand = hand;
      player.deck = deck;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${found.length > 0 ? found.join('、') + '加入手牌' : '无可用目标'}）`];
      return s;
    });
  }, []);

  const doPlayTrainerWithPicks = useCallback((trainerCardId: string, pickedCardIds: string[]) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];
      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.hand = hand;
      player.discard = [...player.discard, tCard];

      const deck = [...player.deck];
      const bench = [...player.bench];
      const placed: string[] = [];
      for (const pid of pickedCardIds) {
        const di = deck.findIndex(c => c.id === pid);
        if (di !== -1 && bench.length < MAX_BENCH) {
          const [card] = deck.splice(di, 1);
          if (card.type === 'pokemon') {
            const pc = card as import('../types').PokemonCard;
            bench.push({ card: pc, currentHp: pc.hp, attachedEnergy: [], damageCounters: 0 });
            placed.push(pc.name);
          }
        }
      }
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      player.deck = deck;
      player.bench = bench;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${placed.length > 0 ? placed.join('、') + '放至后备席' : '无可用目标'}）`];
      return s;
    });
  }, []);

  const doEvolve = useCallback((handCardId: string, targetIdx: number) => {
    setState(prev => prev ? evolvePokemon(prev, 'player', handCardId, targetIdx) : prev);
  }, []);

  const doTMEvolve = useCallback((trainerCardId: string, evoCardIds: string[]) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];

      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.discard = [...player.discard, tCard];

      const deck = [...player.deck];
      const bench = [...player.bench];
      const evolved: string[] = [];
      const usedBenchIndices = new Set<number>();

      for (const evoId of evoCardIds) {
        const deckIdx = deck.findIndex(c => c.id === evoId);
        if (deckIdx === -1) continue;
        const evoCard = deck[deckIdx] as import('../types').PokemonCard;
        if (!evoCard.evolvesFrom) continue;

        const benchIdx = bench.findIndex((b, i) => !usedBenchIndices.has(i) && b.card.name === evoCard.evolvesFrom);
        if (benchIdx === -1) continue;

        usedBenchIndices.add(benchIdx);
        deck.splice(deckIdx, 1);
        const target = bench[benchIdx];
        bench[benchIdx] = {
          ...target,
          card: evoCard,
          currentHp: target.currentHp + (evoCard.hp - target.card.hp),
          statusCondition: undefined,
          turnEvolved: s.turn,
        };
        evolved.push(`${target.card.name}→${evoCard.name}`);
      }

      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      player.hand = hand;
      player.deck = deck;
      player.bench = bench;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${evolved.length > 0 ? evolved.join('、') + '进化成功' : '无可用目标'}）`];
      return s;
    });
  }, []);

  const doTMDevolve = useCallback((trainerCardId: string) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];

      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);
      player.discard = [...player.discard, tCard];
      player.hand = hand;
      s.player = player;

      const opp = { ...s.opponent };
      const oppHand = [...opp.hand];
      const devolved: string[] = [];
      const allCards: import('../types').Card[] = [...opp.hand, ...opp.deck, ...opp.discard, ...player.hand, ...player.deck, ...player.discard];
      if (opp.active) allCards.push(opp.active.card);
      opp.bench.forEach(b => allCards.push(b.card));
      if (player.active) allCards.push(player.active.card);
      player.bench.forEach(b => allCards.push(b.card));

      const findPrevo = (name: string) => allCards.find(c => c.type === 'pokemon' && (c as import('../types').PokemonCard).name === name) as import('../types').PokemonCard | undefined;

      if (opp.active && opp.active.card.evolvesFrom) {
        const prevo = findPrevo(opp.active.card.evolvesFrom);
        if (prevo) {
          const evoCard = opp.active.card;
          oppHand.push(evoCard);
          opp.active = {
            ...opp.active,
            card: { ...prevo, id: `devolve-${Date.now()}-active` },
            currentHp: Math.min(opp.active.currentHp, prevo.hp),
          };
          devolved.push(`${evoCard.name}→${prevo.name}`);
        }
      }

      const oppBench = [...opp.bench];
      for (let i = 0; i < oppBench.length; i++) {
        if (oppBench[i].card.evolvesFrom) {
          const prevo = findPrevo(oppBench[i].card.evolvesFrom!);
          if (prevo) {
            const evoCard = oppBench[i].card;
            oppHand.push(evoCard);
            oppBench[i] = {
              ...oppBench[i],
              card: { ...prevo, id: `devolve-${Date.now()}-bench-${i}` },
              currentHp: Math.min(oppBench[i].currentHp, prevo.hp),
            };
            devolved.push(`${evoCard.name}→${prevo.name}`);
          }
        }
      }

      opp.hand = oppHand;
      opp.bench = oppBench;
      s.opponent = opp;
      s.log = [...s.log, `你使用了${tCard.name}！（${devolved.length > 0 ? devolved.join('、') + '退化' : '对手没有可退化的宝可梦'}）`];
      return s;
    });
  }, []);

  const doSwapPrize = useCallback((trainerCardId: string, prizeCardId: string) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];

      const idx = hand.findIndex(c => c.id === trainerCardId);
      if (idx === -1) return prev;
      const tCard = hand[idx];
      hand.splice(idx, 1);

      const prizes = [...player.prizes];
      const prizeIdx = prizes.findIndex(c => c.id === prizeCardId);
      if (prizeIdx === -1) {
        player.discard = [...player.discard, tCard];
        player.hand = hand;
        s.player = player;
        s.log = [...s.log, `你使用了${tCard.name}！（奖赏卡中未找到目标）`];
        return s;
      }

      const [prizeCard] = prizes.splice(prizeIdx, 1);
      hand.push(prizeCard);
      prizes.push(tCard);
      for (let i = prizes.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [prizes[i], prizes[j]] = [prizes[j], prizes[i]]; }

      player.hand = hand;
      player.prizes = prizes;
      s.player = player;
      s.log = [...s.log, `你使用了${tCard.name}！（${prizeCard.name}从奖赏卡加入手牌）`];
      return s;
    });
  }, []);

  const doAbilityAttachEnergy = useCallback((energyCardId: string, targetIdx: number, abilitySource: string) => {
    setState(prev => {
      if (!prev) return prev;
      let s = { ...prev };
      const player = { ...s.player };
      const hand = [...player.hand];

      const eIdx = hand.findIndex(c => c.id === energyCardId);
      if (eIdx === -1) return prev;
      const eCard = hand[eIdx] as import('../types').EnergyCard;
      hand.splice(eIdx, 1);
      player.hand = hand;

      if (targetIdx === -1 && player.active) {
        player.active = { ...player.active, attachedEnergy: [...player.active.attachedEnergy, eCard.energyType] };
      } else if (targetIdx >= 0 && targetIdx < player.bench.length) {
        const bench = [...player.bench];
        bench[targetIdx] = { ...bench[targetIdx], attachedEnergy: [...bench[targetIdx].attachedEnergy, eCard.energyType] };
        player.bench = bench;
      }

      s.player = player;
      const targetName = targetIdx === -1 ? player.active?.card.name : player.bench[targetIdx]?.card.name;
      s.log = [...s.log, `通过特性「${abilitySource}」将${eCard.name}附给了${targetName || '宝可梦'}`];
      return s;
    });
  }, []);

  const doUseAbility = useCallback((pickedCardIds: string[]) => {
    setState(prev => {
      if (!prev || !prev.player.active) return prev;
      let s = { ...prev };
      const player = { ...s.player };

      const deck = [...player.deck];
      const hand = [...player.hand];
      const found: string[] = [];
      for (const pid of pickedCardIds) {
        const di = deck.findIndex(c => c.id === pid);
        if (di !== -1) {
          const [card] = deck.splice(di, 1);
          hand.push(card);
          found.push(card.name);
        }
      }
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      player.hand = hand;
      player.deck = deck;
      player.active = { ...player.active!, abilityUsedThisTurn: true };
      s.player = player;
      s.log = [...s.log, `你使用了特性「${player.active!.card.ability?.name}」！（${found.length > 0 ? found.join('、') + '加入手牌' : '无可用目标'}）`];
      return s;
    });
  }, []);

  const doAttack = useCallback((attackIdx: number) => {
    setState(prev => {
      if (!prev || !prev.player.active) return prev;
      let s = performAttack(prev, 'player', attackIdx);
      if (s.phase !== 'game-over' && s.phase !== 'choose-active') {
        s = endTurn(s);
      }
      return s;
    });
  }, []);

  const doAttackWithSwitch = useCallback((attackIdx: number, benchIdx: number) => {
    setState(prev => {
      if (!prev || !prev.player.active) return prev;
      let s = performAttack(prev, 'player', attackIdx);
      if (s.phase !== 'game-over' && s.phase !== 'choose-active') {
        s = switchActive(s, 'player', benchIdx);
        s = endTurn(s);
      }
      return s;
    });
  }, []);

  const doRetreat = useCallback((benchIdx: number) => {
    setState(prev => prev ? retreat(prev, 'player', benchIdx) : prev);
  }, []);

  const doEndTurn = useCallback(() => {
    setState(prev => prev ? endTurn(prev) : prev);
  }, []);

  const doChooseNewActive = useCallback((benchIdx: number) => {
    setState(prev => prev ? chooseNewActive(prev, 'player', benchIdx) : prev);
  }, []);

  useEffect(() => {
    if (!state) return;
    if (state.phase === 'between-turns' && state.currentTurn === 'opponent' && !aiRunning.current) {
      aiRunning.current = true;
      const currentState = state;
      const run = async () => {
        let s = startTurn(currentState);
        setState(s);
        await new Promise(r => setTimeout(r, 500));

        s = await aiTurn(s, () => {});
        setState(s);
        await new Promise(r => setTimeout(r, 500));

        if (s.phase !== 'game-over' && s.phase !== 'choose-active') {
          s = startTurn(s);
          setState(s);
        }
        aiRunning.current = false;
      };
      run();
    }
  }, [state?.phase, state?.currentTurn]);

  const resetGame = useCallback(() => {
    setState(null);
    setPlayerDeck(null);
    aiRunning.current = false;
  }, []);

  return {
    state, playerDeck, startGame, selectActive, finishSetup,
    doPlaceBench, doAttachEnergy, doPlayTrainer, doPlayTrainerWithPicks, doSearchDeckToHand, doRecoverFromDiscard, doRecoverToDeck, doDiscardThenSearch, doBossOrder, doReturnToHand, doChooseNewActive, doCrossSwitcher,
    doEvolve, doTMEvolve, doTMDevolve, doUseAbility, doAbilityAttachEnergy, doSwapPrize, doAttack, doAttackWithSwitch, doRetreat, doEndTurn, resetGame, doMulligan,
  };
}
