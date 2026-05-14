export type EnergyType = 'fire' | 'water' | 'grass' | 'electric' | 'psychic' | 'fighting' | 'dark' | 'steel' | 'colorless';

export type CardType = 'pokemon' | 'trainer' | 'energy';

export interface EnergyCost {
  type: EnergyType;
  amount: number;
}

export interface Attack {
  name: string;
  cost: EnergyCost[];
  damage: number;
  effect?: string;
  effectFn?: (state: GameState, attackerSide: 'player' | 'opponent') => GameState;
}

export interface Ability {
  name: string;
  description: string;
}

export interface PokemonCard {
  id: string;
  type: 'pokemon';
  name: string;
  hp: number;
  energyType: EnergyType;
  weakness?: EnergyType;
  resistance?: EnergyType;
  retreatCost: number;
  attacks: Attack[];
  stage: 'basic' | 'stage1' | 'stage2';
  evolvesFrom?: string;
  imageColor: string;
  cardImage?: string;
  isEx?: boolean;
  isVStar?: boolean;
  prizeValue: number; // 1=normal, 2=ex/V/VSTAR
  ability?: Ability;
}

export interface TrainerCard {
  id: string;
  type: 'trainer';
  name: string;
  description: string;
  trainerType: 'item' | 'supporter' | 'stadium' | 'tool';
  effectFn: (state: GameState, side: 'player' | 'opponent') => GameState;
}

export interface EnergyCard {
  id: string;
  type: 'energy';
  name: string;
  energyType: EnergyType;
  isSpecial?: boolean;
}

export type Card = PokemonCard | TrainerCard | EnergyCard;

export interface ActivePokemon {
  card: PokemonCard;
  currentHp: number;
  attachedEnergy: EnergyType[];
  statusCondition?: 'poisoned' | 'burned' | 'paralyzed' | 'asleep' | 'confused';
  damageCounters: number;
  turnPlaced?: number;
  turnEvolved?: number;
  abilityUsedThisTurn?: boolean;
}

export interface PlayerState {
  name: string;
  deck: Card[];
  hand: Card[];
  active: ActivePokemon | null;
  bench: ActivePokemon[];
  discard: Card[];
  prizes: Card[];
  energyPlayedThisTurn: boolean;
  supporterPlayedThisTurn: boolean;
  vstarUsed?: boolean;
}

export interface GameState {
  player: PlayerState;
  opponent: PlayerState;
  turn: number;
  currentTurn: 'player' | 'opponent';
  phase: 'deck-select' | 'setup' | 'draw' | 'main' | 'attack' | 'between-turns' | 'choose-active' | 'game-over';
  winner: 'player' | 'opponent' | null;
  log: string[];
  selectedAttack: number | null;
}

export interface Deck {
  id: string;
  name: string;
  description: string;
  coverColor: string;
  coverImage?: string;
  energyType: EnergyType;
  cards: Card[];
}

export const MAX_BENCH = 5;
export const PRIZE_COUNT = 6;
export const DECK_SIZE = 60;
