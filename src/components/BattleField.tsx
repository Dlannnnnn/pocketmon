import React, { useState, useRef, useEffect } from 'react';
import { GameState, Card, PokemonCard, EnergyType, MAX_BENCH, ActivePokemon } from '../types';
import { ActivePokemonView } from './ActivePokemonView';
import { CardView } from './CardView';
import { CardDetail } from './CardDetail';
import { cardImages } from '../data/cardImages';
import { canPayCost, checkTrainerPlayable, findBasicForStage2, canEvolve } from '../engine/gameEngine';
import { CardPicker } from './CardPicker';

const energySymbols: Record<EnergyType, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  psychic: '🔮', fighting: '👊', dark: '🌑', steel: '⚙️', colorless: '⭐',
};

const PASSIVE_ABILITIES = new Set([
  '毫不在意', '暗夜振翼', '恶作剧之锁', '振奋之心', '闪焰之幕',
  '浪花水帘', '老练招式', '电气象征', '漆黑灾祸',
  '夜光信号', '烈炎支配', '拓荒之路',
]);

interface Props {
  state: GameState;
  onAttack: (idx: number) => void;
  onPlaceBench: (cardId: string) => void;
  onAttachEnergy: (cardId: string, targetIdx: number) => void;
  onPlayTrainer: (cardId: string) => void;
  onPlayTrainerWithPicks: (trainerCardId: string, pickedCardIds: string[]) => void;
  onSearchDeckToHand: (trainerCardId: string, pickedCardIds: string[]) => void;
  onRecoverFromDiscard: (trainerCardId: string, pickedCardIds: string[]) => void;
  onRecoverToDeck: (trainerCardId: string, pickedCardIds: string[]) => void;
  onDiscardThenSearch: (trainerCardId: string, discardIds: string[], searchIds: string[]) => void;
  onBossOrder: (trainerCardId: string, benchIdx: number) => void;
  onReturnToHand: (trainerCardId: string, targetIdx: number) => void;
  onChooseNewActive: (benchIdx: number) => void;
  onCrossSwitcher: (cardId1: string, cardId2: string, oppBenchIdx: number, myBenchIdx: number) => void;
  onEvolve: (handCardId: string, targetIdx: number) => void;
  onAttackWithSwitch: (attackIdx: number, benchIdx: number) => void;
  onTMEvolve: (trainerCardId: string, evoCardIds: string[]) => void;
  onTMDevolve: (trainerCardId: string) => void;
  onUseAbility: (pickedCardIds: string[]) => void;
  onAbilityAttachEnergy: (energyCardId: string, targetIdx: number, abilitySource: string) => void;
  onSwapPrize: (trainerCardId: string, prizeCardId: string) => void;
  onRetreat: (benchIdx: number) => void;
  onEndTurn: () => void;
  onReset: () => void;
}

export const BattleField: React.FC<Props> = ({
  state, onAttack, onPlaceBench, onAttachEnergy, onPlayTrainer, onPlayTrainerWithPicks, onSearchDeckToHand, onRecoverFromDiscard, onRecoverToDeck, onDiscardThenSearch, onBossOrder, onReturnToHand, onChooseNewActive, onCrossSwitcher, onEvolve, onAttackWithSwitch, onTMEvolve, onTMDevolve, onUseAbility, onAbilityAttachEnergy, onSwapPrize, onRetreat, onEndTurn, onReset,
}) => {
  const logRef = useRef<HTMLDivElement>(null);
  const [selectedHandCard, setSelectedHandCard] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [inspecting, setInspecting] = useState<{ card: Card; active?: ActivePokemon } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>(0);
  const [confirm, setConfirm] = useState<{ msg: string; detail?: string; onConfirm: () => void } | null>(null);
  const [picker, setPicker] = useState<{
    title: string; description: string; cards: Card[];
    minPick: number; maxPick: number;
    onConfirm: (selected: Card[]) => void;
    canSelect?: (card: Card, currentSelected: Card[]) => string | null;
  } | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };

  const askConfirm = (msg: string, detail: string | undefined, action: () => void) => {
    setConfirm({ msg, detail, onConfirm: () => { action(); setConfirm(null); } });
  };

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [state.log]);

  useEffect(() => {
    if (state.phase === 'choose-active' && !state.player.active && state.player.bench.length > 0) {
      const targets = state.player.bench.map((b, i) => ({
        ...b.card,
        id: `choose-active-${i}`,
        _targetIdx: i,
        _label: `🛡️ 后备${i + 1}`,
        _sublabel: `HP ${b.currentHp}/${b.card.hp} | 能量×${b.attachedEnergy.length}`,
      } as any));
      setPicker({
        title: '你的出战宝可梦被击倒了！',
        description: '选择1只后备席宝可梦上场出战',
        cards: targets,
        minPick: 1,
        maxPick: 1,
        onConfirm: (selected) => {
          setPicker(null);
          const benchIdx = (selected[0] as any)._targetIdx as number;
          onChooseNewActive(benchIdx);
        },
      });
    }
  }, [state.phase, state.player.active]);

  const isPlayerTurn = state.currentTurn === 'player' && state.phase === 'main';
  const isFirstTurn = state.turn === 1;

  const handleHandCardClick = (card: Card) => {
    if (!isPlayerTurn) {
      showToast('现在不是你的回合');
      return;
    }

    if (card.type === 'energy') {
      if (state.player.energyPlayedThisTurn) {
        showToast('每回合只能附加1张能量');
        return;
      }
      const targets: { name: string; idx: number; info: string }[] = [];
      if (state.player.active) {
        const a = state.player.active;
        targets.push({ name: a.card.name, idx: -1, info: `[前场] ${a.card.name} HP:${a.currentHp}/${a.card.hp} 能量:${a.attachedEnergy.length}` });
      }
      state.player.bench.forEach((b, i) => {
        targets.push({ name: b.card.name, idx: i, info: `[后备${i+1}] ${b.card.name} HP:${b.currentHp}/${b.card.hp} 能量:${b.attachedEnergy.length}` });
      });
      if (targets.length === 0) {
        showToast('场上没有宝可梦可以附加能量');
        return;
      }
      if (targets.length === 1) {
        askConfirm(`附加「${card.name}」`, `将能量附给 ${targets[0].info}`, () => {
          onAttachEnergy(card.id, targets[0].idx);
          setSelectedHandCard(null);
        });
      } else {
        setConfirm({
          msg: `附加「${card.name}」给哪只宝可梦？`,
          detail: undefined,
          onConfirm: () => {},
        });
        setConfirm(null);
        setPicker({
          title: `将「${card.name}」附给哪只宝可梦？`,
          description: '选择1只场上的宝可梦附加能量（每回合限1次）',
          cards: targets.map(t => {
            const pokemon = t.idx === -1 ? state.player.active! : state.player.bench[t.idx];
            return {
              ...pokemon.card,
              id: `energy-target-${t.idx}`,
              _targetIdx: t.idx,
              _label: t.idx === -1 ? '⚔️ 出战中' : `🛡️ 后备${t.idx + 1}`,
              _sublabel: `HP ${pokemon.currentHp}/${pokemon.card.hp} | 能量×${pokemon.attachedEnergy.length}`,
            } as any;
          }),
          minPick: 1,
          maxPick: 1,
          onConfirm: (selected) => {
            setPicker(null);
            const targetIdx = (selected[0] as any)._targetIdx as number;
            onAttachEnergy(card.id, targetIdx);
            setSelectedHandCard(null);
          },
        });
      }
      return;
    }

    if (card.type === 'trainer') {
      const reason = checkTrainerPlayable(state, 'player', card.id);
      if (reason) {
        showToast(reason);
        return;
      }
      const tc = card as import('../types').TrainerCard;
      const cardName = tc.name;

      if (tc.trainerType === 'tool' && cardName !== '森林封印石' && !cardName.startsWith('招式学习器')) {
        showToast(`「${cardName}」是宝可梦道具，无法直接使用。效果：${tc.description}`);
        return;
      }

      if (tc.trainerType === 'stadium') {
        showToast(`「${cardName}」是竞技场卡，当前系统暂不支持放置竞技场`);
        return;
      }

      if (cardName === '神奇糖果') {
        const hand = state.player.hand;
        const allCards = [...hand, ...state.player.deck, ...state.player.discard] as Card[];
        if (state.player.active) allCards.push(state.player.active.card);
        state.player.bench.forEach(b => allCards.push(b.card));

        const stage2Cards = hand.filter(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'stage2') as PokemonCard[];
        const pairs: { stage2: PokemonCard; basicName: string; targetIdx: number; targetMon: import('../types').ActivePokemon }[] = [];

        for (const s2 of stage2Cards) {
          const basicName = findBasicForStage2(s2, allCards);
          if (!basicName) continue;
          if (state.player.active?.card.stage === 'basic' && state.player.active.card.name === basicName) {
            if (!canEvolve(state, 'player', state.player.active)) {
              pairs.push({ stage2: s2, basicName, targetIdx: -1, targetMon: state.player.active });
            }
          }
          state.player.bench.forEach((b, i) => {
            if (b.card.stage === 'basic' && b.card.name === basicName) {
              if (!canEvolve(state, 'player', b)) {
                pairs.push({ stage2: s2, basicName, targetIdx: i, targetMon: b });
              }
            }
          });
        }

        if (pairs.length === 0) {
          showToast('没有可以跳级进化的组合（首回合/刚上场的宝可梦不能进化）');
          return;
        }

        const targets = pairs.map((p, i) => ({
          ...p.targetMon.card,
          id: `candy-target-${i}`,
          _pairIdx: i,
          _label: p.targetIdx === -1 ? '⚔️ 出战中' : `🛡️ 后备${p.targetIdx + 1}`,
          _sublabel: `${p.basicName} → ${p.stage2.name}`,
        } as any));

        askConfirm(`使用「神奇糖果」`, tc.description, () => {
          setPicker({
            title: '选择要跳级进化的基础宝可梦',
            description: '将基础宝可梦直接进化为Stage2（跳过Stage1）',
            cards: targets,
            minPick: 1,
            maxPick: 1,
            onConfirm: (selected) => {
              setPicker(null);
              onPlayTrainer(card.id);
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '友好宝芬' || cardName === '巢穴球' || cardName === '对战会员通行证') {
        const maxSlots = MAX_BENCH - state.player.bench.length;
        const maxPick = cardName === '巢穴球' ? 1 : Math.min(2, maxSlots);
        const hpLimit = cardName === '友好宝芬' ? 70 : Infinity;
        const eligible = state.player.deck.filter(c =>
          c.type === 'pokemon' && (c as PokemonCard).stage === 'basic' && (c as PokemonCard).hp <= hpLimit
        );
        askConfirm(`使用「${cardName}」`, tc.description, () => {
          setPicker({
            title: `选择要放至后备席的基础宝可梦`,
            description: `最多选择 ${maxPick} 只${hpLimit < Infinity ? `（HP ≤ ${hpLimit}）` : ''}`,
            cards: eligible,
            minPick: 0,
            maxPick: maxPick,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onPlayTrainerWithPicks(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '交错切换机') {
        const otherCross = state.player.hand.find(c => c.id !== card.id && c.name === '交错切换机');
        if (!otherCross) { showToast('需要手牌中有2张交错切换机'); return; }
        const oppBenchTargets = state.opponent.bench.map((b, i) => ({
          ...b.card,
          id: `opp-bench-${i}`,
          _benchIdx: i,
          _sublabel: `HP ${b.currentHp}/${b.card.hp}`,
        } as any));
        askConfirm(`使用2张「交错切换机」`, tc.description, () => {
          setPicker({
            title: '第1步：选择对手的1只备战宝可梦拉上前场',
            description: '选择要拉上对手前场的宝可梦',
            cards: oppBenchTargets,
            minPick: 1,
            maxPick: 1,
            onConfirm: (selectedOpp) => {
              const oppIdx = (selectedOpp[0] as any)._benchIdx as number;
              const oppName = state.opponent.bench[oppIdx].card.name;
              const myBenchTargets = state.player.bench.map((b, i) => ({
                ...b.card,
                id: `my-bench-${i}`,
                _benchIdx: i,
                _sublabel: `HP ${b.currentHp}/${b.card.hp}`,
              } as any));
              setPicker({
                title: '第2步：选择自己的1只备战宝可梦替换出战',
                description: `对手的${oppName}将被拉上前场`,
                cards: myBenchTargets,
                minPick: 1,
                maxPick: 1,
                onConfirm: (selectedMy) => {
                  setPicker(null);
                  const myIdx = (selectedMy[0] as any)._benchIdx as number;
                  onCrossSwitcher(card.id, otherCross.id, oppIdx, myIdx);
                  setSelectedHandCard(null);
                },
              });
            },
          });
        });
        return;
      }

      if (cardName === '宝可装置3.0') {
        const top7 = state.player.deck.slice(0, 7);
        const supporters = top7.filter(c =>
          c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'supporter'
        );
        if (supporters.length === 0) {
          showToast('牌库上方7张卡中没有支援者卡');
          return;
        }
        askConfirm(`使用「宝可装置3.0」`, tc.description, () => {
          setPicker({
            title: '从牌库上方7张中选择1张支援者',
            description: `找到 ${supporters.length} 张支援者`,
            cards: supporters,
            minPick: 1,
            maxPick: 1,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onSearchDeckToHand(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '珠贝') {
        const waterPokemon = state.player.deck.filter(c =>
          c.type === 'pokemon' && (c as PokemonCard).energyType === 'water'
        );
        const items = state.player.deck.filter(c =>
          c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'item'
        );
        const eligible = [...waterPokemon, ...items];
        askConfirm(`使用「珠贝」`, tc.description, () => {
          setPicker({
            title: '从牌库选择【水】宝可梦和物品各1张',
            description: `可选：${waterPokemon.length}只水宝可梦，${items.length}张物品`,
            cards: eligible,
            minPick: 0,
            maxPick: 2,
            canSelect: (newCard, currentSelected) => {
              if (newCard.type === 'pokemon' && currentSelected.some(c => c.type === 'pokemon')) {
                return '已选择了1只水宝可梦，不能再选';
              }
              if (newCard.type === 'trainer' && currentSelected.some(c => c.type === 'trainer')) {
                return '已选择了1张物品卡，不能再选';
              }
              return null;
            },
            onConfirm: (selectedCards) => {
              setPicker(null);
              onSearchDeckToHand(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '派帕') {
        const eligible = state.player.deck.filter(c =>
          c.type === 'trainer' && ((c as import('../types').TrainerCard).trainerType === 'item' || (c as import('../types').TrainerCard).trainerType === 'tool')
        );
        askConfirm(`使用「派帕」`, tc.description, () => {
          setPicker({
            title: '从牌库选择物品/道具卡加入手牌',
            description: '最多选择2张（物品和宝可梦道具各1张）',
            cards: eligible,
            minPick: 0,
            maxPick: 2,
            canSelect: (newCard, currentSelected) => {
              const newType = (newCard as import('../types').TrainerCard).trainerType;
              const hasItem = currentSelected.some(c => (c as import('../types').TrainerCard).trainerType === 'item');
              const hasTool = currentSelected.some(c => (c as import('../types').TrainerCard).trainerType === 'tool');
              if (newType === 'item' && hasItem) return '已选择了1张物品卡，不能再选';
              if (newType === 'tool' && hasTool) return '已选择了1张宝可梦道具卡，不能再选';
              return null;
            },
            onConfirm: (selectedCards) => {
              setPicker(null);
              onSearchDeckToHand(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '秘密箱') {
        const handWithout = state.player.hand.filter(c => c.id !== card.id);
        askConfirm(`使用「秘密箱」`, tc.description, () => {
          setPicker({
            title: '第1步：选择3张手牌弃掉',
            description: '必须弃掉3张手牌作为代价',
            cards: handWithout,
            minPick: 3,
            maxPick: 3,
            onConfirm: (discardCards) => {
              const discardIds = discardCards.map(c => c.id);
              const deck = state.player.deck;
              const items = deck.filter(c => c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'item');
              const tools = deck.filter(c => c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'tool');
              const supporters = deck.filter(c => c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'supporter');
              const stadiums = deck.filter(c => c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'stadium');
              const eligible = [...items, ...tools, ...supporters, ...stadiums];
              if (eligible.length === 0) {
                setPicker(null);
                onDiscardThenSearch(card.id, discardIds, []);
                setSelectedHandCard(null);
                return;
              }
              setPicker({
                title: '第2步：从牌库选择卡牌（物品/道具/支援者/竞技场各最多1张）',
                description: '每种类型最多选1张，最多共4张',
                cards: eligible,
                minPick: 0,
                maxPick: 4,
                canSelect: (newCard, currentSelected) => {
                  const newType = (newCard as import('../types').TrainerCard).trainerType;
                  const has = currentSelected.some(c => (c as import('../types').TrainerCard).trainerType === newType);
                  const labels: Record<string, string> = { item: '物品', tool: '宝可梦道具', supporter: '支援者', stadium: '竞技场' };
                  if (has) return `已选择了1张${labels[newType] || newType}卡，不能再选`;
                  return null;
                },
                onConfirm: (searchCards) => {
                  setPicker(null);
                  onDiscardThenSearch(card.id, discardIds, searchCards.map(c => c.id));
                  setSelectedHandCard(null);
                },
              });
            },
          });
        });
        return;
      }

      if (cardName === '高级球') {
        const handWithout = state.player.hand.filter(c => c.id !== card.id);
        askConfirm(`使用「高级球」`, tc.description, () => {
          setPicker({
            title: '第1步：选择2张手牌弃掉',
            description: '必须弃掉2张手牌作为代价',
            cards: handWithout,
            minPick: 2,
            maxPick: 2,
            onConfirm: (discardCards) => {
              const discardIds = discardCards.map(c => c.id);
              const eligible = state.player.deck.filter(c => c.type === 'pokemon');
              setPicker({
                title: '第2步：从牌库选择1只宝可梦',
                description: '选择的宝可梦将加入手牌',
                cards: eligible,
                minPick: 0,
                maxPick: 1,
                onConfirm: (searchCards) => {
                  setPicker(null);
                  onDiscardThenSearch(card.id, discardIds, searchCards.map(c => c.id));
                  setSelectedHandCard(null);
                },
              });
            },
          });
        });
        return;
      }

      if (cardName === '大地容器') {
        const handWithout = state.player.hand.filter(c => c.id !== card.id);
        const energyInDeck = state.player.deck.filter(c =>
          c.type === 'energy' && !(c as import('../types').EnergyCard).isSpecial
        );
        askConfirm(`使用「大地容器」`, tc.description, () => {
          setPicker({
            title: '第1步：选择1张手牌弃掉',
            description: '必须弃掉1张手牌作为代价',
            cards: handWithout,
            minPick: 1,
            maxPick: 1,
            onConfirm: (discardCards) => {
              const discardIds = discardCards.map(c => c.id);
              setPicker({
                title: '第2步：从牌库选择最多2张基本能量',
                description: '选择的能量将加入手牌',
                cards: energyInDeck,
                minPick: 0,
                maxPick: 2,
                onConfirm: (searchCards) => {
                  setPicker(null);
                  onDiscardThenSearch(card.id, discardIds, searchCards.map(c => c.id));
                  setSelectedHandCard(null);
                },
              });
            },
          });
        });
        return;
      }

      if (cardName === '超级球') {
        const top7 = state.player.deck.slice(0, 7).filter(c => c.type === 'pokemon');
        askConfirm(`使用「超级球」`, tc.description, () => {
          setPicker({
            title: '从牌库顶部7张中选择1只宝可梦',
            description: '选择1只宝可梦加入手牌',
            cards: top7,
            minPick: 0,
            maxPick: 1,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onSearchDeckToHand(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '弗图博士的剧本') {
        const targets: any[] = [];
        if (state.player.active) {
          targets.push({
            ...state.player.active.card,
            id: 'turo-target-active',
            _targetIdx: -1,
            _label: '⚔️ 出战中',
            _sublabel: `HP ${state.player.active.currentHp}/${state.player.active.card.hp}`,
          });
        }
        state.player.bench.forEach((b, i) => {
          targets.push({
            ...b.card,
            id: `turo-target-${i}`,
            _targetIdx: i,
            _label: `🛡️ 后备${i + 1}`,
            _sublabel: `HP ${b.currentHp}/${b.card.hp}`,
          });
        });
        if (targets.length === 0) {
          showToast('场上没有宝可梦可以回收');
          return;
        }
        askConfirm(`使用「弗图博士的剧本」`, tc.description, () => {
          setPicker({
            title: '选择1只场上的宝可梦放回手牌',
            description: '该宝可梦身上附着的能量等卡牌将被弃掉',
            cards: targets,
            minPick: 1,
            maxPick: 1,
            onConfirm: (selected) => {
              setPicker(null);
              const targetIdx = (selected[0] as any)._targetIdx as number;
              onReturnToHand(card.id, targetIdx);
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '老大的指令' || cardName === '反击捕捉器') {
        const oppBench = state.opponent.bench;
        if (oppBench.length === 0) {
          showToast('对手没有后备席宝可梦');
          return;
        }
        const targets = oppBench.map((b, i) => ({
          ...b.card,
          id: `boss-target-${i}`,
          _targetIdx: i,
          _label: `🛡️ 后备${i + 1}`,
          _sublabel: `HP ${b.currentHp}/${b.card.hp} | 能量×${b.attachedEnergy.length}`,
        } as any));
        askConfirm(`使用「${cardName}」`, tc.description, () => {
          setPicker({
            title: '选择对手1只后备席宝可梦拉上前场',
            description: `当前对手前场: ${state.opponent.active?.card.name || '无'}`,
            cards: targets,
            minPick: 1,
            maxPick: 1,
            onConfirm: (selected) => {
              setPicker(null);
              const benchIdx = (selected[0] as any)._targetIdx as number;
              onBossOrder(card.id, benchIdx);
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '朋友手册') {
        const eligible = state.player.discard.filter(c =>
          c.type === 'trainer' && (c as import('../types').TrainerCard).trainerType === 'supporter'
        );
        if (eligible.length === 0) {
          showToast('弃牌区没有支援者卡可回收');
          return;
        }
        askConfirm(`使用「朋友手册」`, tc.description, () => {
          setPicker({
            title: '从弃牌区选择最多2张支援者卡',
            description: '选择的卡牌将放回牌库并重洗',
            cards: eligible,
            minPick: 0,
            maxPick: 2,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onRecoverToDeck(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '夜间担架') {
        const eligible = state.player.discard.filter(c =>
          c.type === 'pokemon' || (c.type === 'energy' && !(c as import('../types').EnergyCard).isSpecial)
        );
        if (eligible.length === 0) {
          showToast('弃牌区没有宝可梦或基本能量可回收');
          return;
        }
        askConfirm(`使用「夜间担架」`, tc.description, () => {
          setPicker({
            title: '从弃牌区选择1张宝可梦或基本能量',
            description: '选择的卡牌将加入手牌',
            cards: eligible,
            minPick: 0,
            maxPick: 1,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onRecoverFromDiscard(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '厉害钓竿') {
        const eligible = state.player.discard.filter(c =>
          c.type === 'pokemon' || (c.type === 'energy' && !(c as import('../types').EnergyCard).isSpecial)
        );
        if (eligible.length === 0) {
          showToast('弃牌区没有宝可梦或基本能量可回收');
          return;
        }
        askConfirm(`使用「厉害钓竿」`, tc.description, () => {
          setPicker({
            title: '从弃牌区选择最多3张宝可梦或基本能量',
            description: '选择的卡牌将放回牌库并重洗',
            cards: eligible,
            minPick: 0,
            maxPick: 3,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onRecoverToDeck(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '能量回收') {
        const eligible = state.player.discard.filter(c =>
          c.type === 'energy' && !(c as import('../types').EnergyCard).isSpecial
        );
        if (eligible.length === 0) {
          showToast('弃牌区没有基本能量可回收');
          return;
        }
        askConfirm(`使用「能量回收」`, tc.description, () => {
          setPicker({
            title: '从弃牌区选择最多2张基本能量',
            description: '选择的能量将加入手牌',
            cards: eligible,
            minPick: 0,
            maxPick: 2,
            onConfirm: (selectedCards) => {
              setPicker(null);
              onRecoverFromDiscard(card.id, selectedCards.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '洗翠的沉重球') {
        const basicInPrizes = state.player.prizes.filter(c =>
          c.type === 'pokemon' && (c as PokemonCard).stage === 'basic'
        );
        if (basicInPrizes.length === 0) {
          showToast('奖赏卡中没有基础宝可梦');
          return;
        }
        askConfirm(`使用「洗翠的沉重球」`, tc.description, () => {
          setPicker({
            title: '从奖赏卡中选择1张基础宝可梦',
            description: '选择的宝可梦将与洗翠的沉重球互换，加入手牌',
            cards: basicInPrizes,
            minPick: 1,
            maxPick: 1,
            onConfirm: (selected) => {
              setPicker(null);
              onSwapPrize(card.id, selected[0].id);
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '招式学习器 进化') {
        const benchNames = state.player.bench.map(b => b.card.name);
        const evoCards = state.player.deck.filter(c =>
          c.type === 'pokemon' &&
          (c as PokemonCard).evolvesFrom &&
          benchNames.includes((c as PokemonCard).evolvesFrom!)
        );
        if (evoCards.length === 0) {
          showToast('牌库中没有可以进化备战宝可梦的卡牌');
          return;
        }
        if (state.player.bench.length === 0) {
          showToast('备战区没有宝可梦');
          return;
        }
        askConfirm(`使用「招式学习器 进化」`, tc.description, () => {
          setPicker({
            title: '从牌库选择进化卡（最多2张）',
            description: '选择的进化卡将放在对应的备战宝可梦上进行进化',
            cards: evoCards,
            minPick: 1,
            maxPick: Math.min(2, evoCards.length),
            onConfirm: (selected) => {
              setPicker(null);
              onTMEvolve(card.id, selected.map(c => c.id));
              setSelectedHandCard(null);
            },
          });
        });
        return;
      }

      if (cardName === '招式学习器 退化') {
        const opp = state.opponent;
        const hasEvolved = (opp.active && opp.active.card.evolvesFrom) ||
          opp.bench.some(b => b.card.evolvesFrom);
        if (!hasEvolved) {
          showToast('对手没有已进化的宝可梦');
          return;
        }
        askConfirm(`使用「招式学习器 退化」`, tc.description, () => {
          onTMDevolve(card.id);
          setSelectedHandCard(null);
        });
        return;
      }

      if (cardName === '森林封印石') {
        const isVPokemon = (p: PokemonCard) => p.name.endsWith('V') && !p.isVStar;
        const vTargets: any[] = [];
        if (state.player.active && isVPokemon(state.player.active.card)) {
          vTargets.push({ ...state.player.active.card, id: 'seal-active', _targetIdx: -1, _label: `出战 HP ${state.player.active.currentHp}/${state.player.active.card.hp}` });
        }
        state.player.bench.forEach((b, i) => {
          if (isVPokemon(b.card)) {
            vTargets.push({ ...b.card, id: `seal-bench-${i}`, _targetIdx: i, _label: `备战${i + 1} HP ${b.currentHp}/${b.card.hp}` });
          }
        });
        if (vTargets.length === 0) {
          showToast('场上没有宝可梦V，无法使用森林封印石');
          return;
        }
        askConfirm(`使用「森林封印石」`, tc.description, () => {
          setPicker({
            title: '选择附着森林封印石的宝可梦V',
            description: '只能附着于宝可梦V身上',
            cards: vTargets,
            minPick: 1,
            maxPick: 1,
            onConfirm: (_selectedV) => {
              const allDeck = [...state.player.deck];
              setPicker({
                title: '【VSTAR力量·星耀炼金术】从牌库选择任意1张卡牌',
                description: '选择1张卡牌加入手牌，并重洗牌库',
                cards: allDeck,
                minPick: 0,
                maxPick: 1,
                onConfirm: (selectedCards) => {
                  setPicker(null);
                  onSearchDeckToHand(card.id, selectedCards.map(c => c.id));
                  setSelectedHandCard(null);
                },
              });
            },
          });
        });
        return;
      }

      askConfirm(`使用「${cardName}」`, tc.description, () => {
        onPlayTrainer(card.id);
        setSelectedHandCard(null);
      });
      return;
    }

    if (card.type === 'pokemon') {
      const pCard = card as PokemonCard;

      if (pCard.evolvesFrom) {
        if (state.player.active?.card.name === pCard.evolvesFrom) {
          const evoReason = canEvolve(state, 'player', state.player.active);
          if (evoReason) {
            showToast(evoReason);
            return;
          }
          askConfirm(`进化为「${pCard.name}」`, `将前场的 ${pCard.evolvesFrom} 进化`, () => {
            onEvolve(card.id, -1);
            setSelectedHandCard(null);
          });
          return;
        }
        for (let i = 0; i < state.player.bench.length; i++) {
          if (state.player.bench[i].card.name === pCard.evolvesFrom) {
            const evoReason = canEvolve(state, 'player', state.player.bench[i]);
            if (evoReason) {
              showToast(evoReason);
              return;
            }
            const benchIdx = i;
            askConfirm(`进化为「${pCard.name}」`, `将后备席的 ${pCard.evolvesFrom} 进化`, () => {
              onEvolve(card.id, benchIdx);
              setSelectedHandCard(null);
            });
            return;
          }
        }
        showToast(`场上没有「${pCard.evolvesFrom}」可以进化为「${pCard.name}」`);
        return;
      }

      if (pCard.stage === 'basic') {
        if (state.player.bench.length >= MAX_BENCH) {
          showToast('后备席已满（最多5只），无法放置基础宝可梦');
          return;
        }
        askConfirm(`放置「${pCard.name}」`, `将 ${pCard.name}（HP ${pCard.hp}）放至后备席`, () => {
          onPlaceBench(card.id);
          setSelectedHandCard(null);
        });
        return;
      }

      showToast(`「${pCard.name}」是${pCard.stage === 'stage1' ? 'Stage1' : 'Stage2'}进化卡，需要场上有对应的基础宝可梦`);
    }
  };

  const handleBenchClick = (idx: number) => {
    if (!isPlayerTurn) return;

    if (selectedHandCard) {
      const card = state.player.hand.find(c => c.id === selectedHandCard) as PokemonCard;
      if (card?.evolvesFrom && state.player.bench[idx]?.card.name === card.evolvesFrom) {
        const evoReason = canEvolve(state, 'player', state.player.bench[idx]);
        if (evoReason) {
          showToast(evoReason);
          setSelectedHandCard(null);
          return;
        }
        onEvolve(selectedHandCard, idx);
      }
      setSelectedHandCard(null);
      return;
    }

    if (state.player.active && state.player.active.attachedEnergy.length >= state.player.active.card.retreatCost) {
      onRetreat(idx);
    }
  };

  const inspect = (card: Card, active?: ActivePokemon) => {
    setInspecting({ card, active });
  };

  const handleAbility = (pokemon: ActivePokemon, _position: 'active' | number) => {
    const ability = pokemon.card.ability;
    if (!ability || !isPlayerTurn) return;
    const isMultiUse = ability.description.includes('任意次');
    if (!isMultiUse && pokemon.abilityUsedThisTurn) {
      showToast('本回合已使用过特性');
      return;
    }

    if (ability.name === '战栗冷气') {
      const waterEnergy = state.player.deck.filter(c => c.type === 'energy' && c.name.includes('水'));
      if (waterEnergy.length === 0) { showToast('牌库中没有基本水能量'); return; }
      askConfirm(`使用特性「战栗冷气」`, ability.description, () => {
        setPicker({
          title: '从牌库选择基本水能量（最多2张）',
          description: '选择的能量将加入手牌',
          cards: waterEnergy,
          minPick: 1,
          maxPick: Math.min(2, waterEnergy.length),
          onConfirm: (selected) => { setPicker(null); onUseAbility(selected.map(c => c.id)); },
        });
      });
    } else if (ability.name === '极低温') {
      const waterInHand = state.player.hand.filter(c => c.type === 'energy' && c.name.includes('水'));
      if (waterInHand.length === 0) { showToast('手牌中没有基本水能量'); return; }
      askConfirm(`使用特性「极低温」`, ability.description, () => {
        setPicker({
          title: '选择手牌中的基本水能量',
          description: '选择1张水能量附着到宝可梦身上',
          cards: waterInHand,
          minPick: 1,
          maxPick: 1,
          onConfirm: (selectedEnergy) => {
            const energyId = selectedEnergy[0].id;
            const targets = [] as any[];
            if (state.player.active) {
              targets.push({ ...state.player.active.card, id: `target-active`, _targetIdx: -1, _label: `出战 HP ${state.player.active.currentHp}/${state.player.active.card.hp}` } as any);
            }
            state.player.bench.forEach((b, i) => {
              targets.push({ ...b.card, id: `target-bench-${i}`, _targetIdx: i, _label: `备战${i + 1} HP ${b.currentHp}/${b.card.hp}` } as any);
            });
            setPicker({
              title: '选择附着能量的宝可梦',
              description: '选择1只宝可梦附着水能量',
              cards: targets,
              minPick: 1,
              maxPick: 1,
              onConfirm: (selectedTarget) => {
                setPicker(null);
                const targetIdx = (selectedTarget[0] as any)._targetIdx as number;
                onAbilityAttachEnergy(energyId, targetIdx, '极低温');
              },
            });
          },
        });
      });
    } else {
      showToast(`特性「${ability.name}」暂未实现交互`);
    }
  };

  if (state.phase === 'game-over') {
    return (
      <div className="game-over-screen">
        <div className="game-over-content">
          <h1>{state.winner === 'player' ? '🎉 你赢了！' : '😞 你输了...'}</h1>
          <div className="game-over-stats">
            <p>总回合数: {state.turn}</p>
            <p>你的剩余奖赏卡: {state.player.prizes.length} / 6</p>
            <p>对手剩余奖赏卡: {state.opponent.prizes.length} / 6</p>
          </div>
          <button className="start-btn" onClick={onReset}>返回主菜单</button>
        </div>
      </div>
    );
  }

  const renderBench = (bench: typeof state.player.bench, isOpp: boolean) => {
    return (
      <div className="bench-area">
        {bench.map((p, i) => {
          const img = p.card.cardImage || cardImages[p.card.name];
          const hpPct = Math.max(0, (p.currentHp / p.card.hp) * 100);
          const hpColor = hpPct > 50 ? '#4caf50' : hpPct > 25 ? '#ff9800' : '#f44336';
          return (
            <div
              key={i}
              className={`bench-slot ${!isOpp ? 'clickable' : ''}`}
              onClick={!isOpp ? () => handleBenchClick(i) : undefined}
            >
              <div className={`bench-mini ${img ? 'bench-has-img' : ''} ${p.card.isEx ? 'ex-bench' : ''} ${p.card.isVStar ? 'vstar-bench' : ''}`} style={{ borderColor: p.card.imageColor }}>
                <button
                  className="bench-inspect-btn"
                  onClick={e => { e.stopPropagation(); inspect(p.card, p); }}
                  title="查看详情"
                >
                  详
                </button>
                {!isOpp && isPlayerTurn && p.card.ability && !PASSIVE_ABILITIES.has(p.card.ability.name) && (
                  <button
                    className="bench-ability-btn"
                    onClick={e => { e.stopPropagation(); handleAbility(p, i); }}
                    title={`特性: ${p.card.ability.name}`}
                  >
                    特
                  </button>
                )}
                {img ? (
                  <>
                    <img className="bench-card-img" src={img} alt={p.card.name} draggable={false} />
                    <div className="bench-img-overlay">
                      <div className="bench-hp-bar" style={{ width: `${hpPct}%`, backgroundColor: hpColor }} />
                      <div className="bench-overlay-info">
                        <span className="bench-overlay-hp">{p.currentHp}/{p.card.hp}</span>
                        <span className="bench-overlay-energy">
                          {p.attachedEnergy.map((e, j) => <span key={j}>{energySymbols[e]}</span>)}
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bench-name">
                      {p.card.name}
                      {p.card.isEx && <span className="bench-ex">ex</span>}
                      {p.card.isVStar && <span className="bench-ex">VS</span>}
                    </div>
                    <div className="bench-hp">{p.currentHp}/{p.card.hp}</div>
                    <div className="bench-energy">
                      {p.attachedEnergy.map((e, j) => <span key={j}>{energySymbols[e]}</span>)}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
        {Array.from({ length: MAX_BENCH - bench.length }).map((_, i) => (
          <div key={`empty-${i}`} className="bench-slot empty" />
        ))}
      </div>
    );
  };

  return (
    <div className="battlefield">
      <div className="battle-top-bar">
        <button className="menu-btn" onClick={() => setShowMenu(true)} title="菜单">☰</button>
        <div className="player-info opponent-info">
          <span className="info-name">对手</span>
          <span className="info-stats">
            🃏{state.opponent.deck.length} ⭐{state.opponent.prizes.length} ✋{state.opponent.hand.length}
          </span>
        </div>
        <div className="turn-indicator">
          第{state.turn}回合 · {state.currentTurn === 'player' ? '你的回合' : '对手回合'}
        </div>
        <div className="player-info my-info">
          <span className="info-name">你</span>
          <span className="info-stats">
            🃏{state.player.deck.length} ⭐{state.player.prizes.length}
          </span>
        </div>
      </div>

      {showMenu && (
        <div className="pause-overlay" onClick={() => setShowMenu(false)}>
          <div className="pause-modal" onClick={e => e.stopPropagation()}>
            <h2>暂停菜单</h2>
            <p className="pause-hint">当前第{state.turn}回合</p>
            <div className="pause-actions">
              <button className="pause-resume-btn" onClick={() => setShowMenu(false)}>
                继续游戏
              </button>
              <button className="pause-surrender-btn" onClick={onReset}>
                投降并返回主页
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="field-side opponent-side">
        <div className="field-row">
          <div className="prize-zone">
            <div className="prize-label">奖赏卡</div>
            <div className="prize-cards">
              {Array.from({ length: state.opponent.prizes.length }).map((_, i) => (
                <div key={i} className="prize-card-back">
                  <img src="/cards/card-back.jpg" alt="奖赏卡" draggable={false} />
                </div>
              ))}
            </div>
            <div className="prize-count">{state.opponent.prizes.length}/6</div>
          </div>
          <div className="field-center">
            {renderBench(state.opponent.bench, true)}
            {state.opponent.active && (
              <ActivePokemonView
                pokemon={state.opponent.active}
                isOpponent
                onInspect={() => inspect(state.opponent.active!.card, state.opponent.active!)}
              />
            )}
          </div>
          <div className="deck-zone">
            <div className="deck-label">牌库</div>
            <div className="deck-pile-stack">
              {[4,3,2,1,0].map(i => (
                <div key={i} className="deck-pile-card" style={{ '--stack-i': i } as React.CSSProperties}>
                  <img src="/cards/card-back.jpg" alt="牌库" draggable={false} />
                </div>
              ))}
            </div>
            <div className="deck-count">{state.opponent.deck.length}</div>
          </div>
        </div>
      </div>

      <div className="field-divider">
        <div className="vs-badge">VS</div>
      </div>

      <div className="field-side player-side">
        <div className="field-row">
          <div className="prize-zone">
            <div className="prize-label">奖赏卡</div>
            <div className="prize-cards">
              {Array.from({ length: state.player.prizes.length }).map((_, i) => (
                <div key={i} className="prize-card-back">
                  <img src="/cards/card-back.jpg" alt="奖赏卡" draggable={false} />
                </div>
              ))}
            </div>
            <div className="prize-count">{state.player.prizes.length}/6</div>
          </div>
          <div className="field-center">
            {state.player.active && (
              <div className="active-area-wrapper">
                <ActivePokemonView
                  pokemon={state.player.active}
                  canAttack={isPlayerTurn}
                  onAttack={(idx) => {
                    if (isFirstTurn) { showToast('先手第1回合不能攻击'); return; }
                    const atk = state.player.active!.card.attacks[idx];
                    if (atk && !canPayCost(state.player.active!.attachedEnergy, atk.cost)) {
                      const needed = atk.cost.map(c => `${c.type}×${c.amount}`).join(' ');
                      showToast(`能量不足，「${atk.name}」需要: ${needed}`);
                      return;
                    }
                    const dmg = atk?.damage || 0;
                    const effect = atk?.effect || '';
                    const isSwitchAttack = effect.includes('与备战宝可梦互换');
                    if (isSwitchAttack && state.player.bench.length > 0) {
                      askConfirm(`使用「${atk.name}」攻击`, `伤害 ${dmg} · ${effect}`, () => {
                        if (state.player.bench.length === 1) {
                          onAttackWithSwitch(idx, 0);
                        } else {
                          const benchTargets = state.player.bench.map((b, i) => ({
                            ...b.card,
                            id: `switch-${i}`,
                            _benchIdx: i,
                            _sublabel: `HP ${b.currentHp}/${b.card.hp}`,
                          } as any));
                          setPicker({
                            title: '选择替换上场的宝可梦',
                            description: `攻击后，${state.player.active!.card.name}将退回备战区`,
                            cards: benchTargets,
                            minPick: 1,
                            maxPick: 1,
                            onConfirm: (selected) => {
                              setPicker(null);
                              const benchIdx = (selected[0] as any)._benchIdx as number;
                              onAttackWithSwitch(idx, benchIdx);
                            },
                          });
                        }
                      });
                    } else {
                      askConfirm(`使用「${atk.name}」攻击`, `伤害 ${dmg}${effect ? ' · ' + effect : ''}`, () => onAttack(idx));
                    }
                  }}
                  onInspect={() => inspect(state.player.active!.card, state.player.active!)}
                  onUseAbility={() => handleAbility(state.player.active!, 'active')}
                />
                {isPlayerTurn && state.player.bench.length > 0 && (
                  <button
                    className="retreat-btn"
                    onClick={() => {
                      const active = state.player.active!;
                      const cost = active.card.retreatCost;
                      if (active.attachedEnergy.length < cost) {
                        showToast(`撤退需要 ${cost} 个能量，当前只有 ${active.attachedEnergy.length} 个`);
                        return;
                      }
                      const benchTargets = state.player.bench.map((b, i) => ({
                        ...b.card,
                        id: `retreat-${i}`,
                        _benchIdx: i,
                        _sublabel: `HP ${b.currentHp}/${b.card.hp}`,
                      } as any));
                      setPicker({
                        title: '选择替换上场的宝可梦',
                        description: `撤退消耗 ${cost} 个能量`,
                        cards: benchTargets,
                        minPick: 1,
                        maxPick: 1,
                        onConfirm: (selected) => {
                          setPicker(null);
                          const benchIdx = (selected[0] as any)._benchIdx as number;
                          const benchMon = state.player.bench[benchIdx];
                          askConfirm(
                            `撤退「${active.card.name}」`,
                            `消耗 ${cost} 个能量，换「${benchMon.card.name}」上场`,
                            () => onRetreat(benchIdx)
                          );
                        },
                      });
                    }}
                  >
                    🔄 撤退 ({state.player.active.card.retreatCost}⚡)
                  </button>
                )}
              </div>
            )}
            {renderBench(state.player.bench, false)}
          </div>
          <div className="deck-zone">
            <div className="deck-label">牌库</div>
            <div className="deck-pile-stack">
              {[4,3,2,1,0].map(i => (
                <div key={i} className="deck-pile-card" style={{ '--stack-i': i } as React.CSSProperties}>
                  <img src="/cards/card-back.jpg" alt="牌库" draggable={false} />
                </div>
              ))}
            </div>
            <div className="deck-count">{state.player.deck.length}</div>
          </div>
        </div>
      </div>

      <div className="hand-area">
        <div className="hand-label">手牌 ({state.player.hand.length})</div>
        <div className="hand-cards">
          {state.player.hand.map(card => (
            <CardView
              key={card.id}
              card={card}
              small
              highlight={selectedHandCard === card.id}
              disabled={!isPlayerTurn}
              onClick={() => handleHandCardClick(card)}
              onInspect={() => inspect(card)}
            />
          ))}
        </div>
      </div>

      {isPlayerTurn && (
        <div className="action-bar">
          {state.turn === 1 && (
            <span className="first-turn-hint">先手第1回合：不能使用支援者，不能攻击</span>
          )}
          <button className="end-turn-btn" onClick={onEndTurn}>结束回合</button>
        </div>
      )}

      <div className="battle-log" ref={logRef}>
        {state.log.slice(-15).map((msg, i) => (
          <div key={i} className={`log-entry ${msg.startsWith('---') ? 'log-turn' : ''}`}>{msg}</div>
        ))}
      </div>

      {inspecting && (
        <CardDetail
          card={inspecting.card}
          activePokemon={inspecting.active}
          onClose={() => setInspecting(null)}
        />
      )}

      {toast && (
        <div className="toast-container">
          <div className="toast-msg">{toast}</div>
        </div>
      )}

      {confirm && (
        <div className="confirm-overlay" onClick={() => setConfirm(null)}>
          <div className="confirm-modal" onClick={e => e.stopPropagation()}>
            <div className="confirm-title">{confirm.msg}</div>
            {confirm.detail && <div className="confirm-detail">{confirm.detail}</div>}
            <div className="confirm-actions">
              <button className="confirm-yes" onClick={confirm.onConfirm}>确认使用</button>
              <button className="confirm-no" onClick={() => setConfirm(null)}>取消</button>
            </div>
          </div>
        </div>
      )}

      {picker && (
        <CardPicker
          key={picker.title}
          title={picker.title}
          description={picker.description}
          cards={picker.cards}
          minPick={picker.minPick}
          maxPick={picker.maxPick}
          onConfirm={picker.onConfirm}
          onCancel={() => setPicker(null)}
          canSelect={picker.canSelect}
        />
      )}
    </div>
  );
};
