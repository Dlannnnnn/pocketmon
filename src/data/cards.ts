import { PokemonCard, TrainerCard, EnergyCard, GameState, Card, MAX_BENCH } from '../types';
import { cardImages } from './cardImages';
import { rareCandyEvolve } from '../engine/gameEngine';

// ====== 沙奈朵ex卡组 Pokemon Cards ======
export const 沙奈朵ex_拉鲁拉丝: PokemonCard = {
  id: '沙奈朵ex_拉鲁拉丝', type: 'pokemon', name: '拉鲁拉丝', hp: 70,
  energyType: 'psychic', weakness: 'dark', resistance: 'fighting', retreatCost: 1, stage: 'basic',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_拉鲁拉丝'],
  attacks: [
    { name: '瞬移破坏', cost: [{ type: 'psychic', amount: 1 }], damage: 10, effect: '将这只宝可梦与备战宝可梦互换。' }
  ],
};

export const 沙奈朵ex_奇鲁莉安: PokemonCard = {
  id: '沙奈朵ex_奇鲁莉安', type: 'pokemon', name: '奇鲁莉安', hp: 80,
  energyType: 'psychic', weakness: 'steel', retreatCost: 2, stage: 'stage1', evolvesFrom: '拉鲁拉丝',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_奇鲁莉安'],
  ability: { name: '精炼', description: '在自己的回合，如果将自己的1张手牌放于弃牌区的话，则可使用1次。从自己牌库上方抽取2张卡牌。' },
  attacks: [
    { name: '巴掌', cost: [{ type: 'psychic', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 30 }
  ],
};

export const 沙奈朵ex_沙奈朵ex: PokemonCard = {
  id: '沙奈朵ex_沙奈朵ex', type: 'pokemon', name: '沙奈朵ex', hp: 310,
  energyType: 'psychic', weakness: 'dark', resistance: 'fighting', retreatCost: 2, stage: 'stage2', evolvesFrom: '奇鲁莉安',
  isEx: true, prizeValue: 2, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_沙奈朵ex'],
  ability: { name: '精神拥抱', description: '在自己的回合可以使用任意次。选择自己弃牌区中的1张「基本【超】能量」，附着于自己的【超】宝可梦身上。然后，在被附着的宝可梦身上放置2个伤害指示物。（对会被【昏厥】的宝可梦，无法使用这个特性。）' },
  attacks: [
    { name: '奇迹之力', cost: [{ type: 'psychic', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 190, effect: '将这只宝可梦的特殊状态，全部恢复。' }
  ],
};

export const 沙奈朵ex_梦幻ex: PokemonCard = {
  id: '沙奈朵ex_梦幻ex', type: 'pokemon', name: '梦幻ex', hp: 180,
  energyType: 'psychic', weakness: 'dark', resistance: 'fighting', retreatCost: 0, stage: 'basic',
  isEx: true, prizeValue: 2, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_梦幻ex'],
  ability: { name: '再起动', description: '在自己的回合可以使用1次。从牌库上方抽取卡牌，直到自己的手牌变为3张为止。' },
  attacks: [
    { name: '基因侵入', cost: [{ type: 'colorless', amount: 3 }], damage: 0, effect: '选择对手战斗宝可梦所拥有的1个招式，作为这个招式使用。' }
  ],
};

export const 沙奈朵ex_愿增猿: PokemonCard = {
  id: '沙奈朵ex_愿增猿', type: 'pokemon', name: '愿增猿', hp: 110,
  energyType: 'psychic', weakness: 'dark', resistance: 'fighting', retreatCost: 1, stage: 'basic',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_愿增猿'],
  ability: { name: '亢奋脑力', description: '如果这只宝可梦身上附着了【恶】能量的话，则在自己的回合可以使用1次。选择自己场上1只宝可梦身上放置的最多3个伤害指示物，转放于对手场上1只宝可梦身上。' },
  attacks: [
    { name: '精神幻觉', cost: [{ type: 'psychic', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 60, effect: '令对手的战斗宝可梦陷入【混乱】状态。' }
  ],
};

export const 沙奈朵ex_克雷色利亚: PokemonCard = {
  id: '沙奈朵ex_克雷色利亚', type: 'pokemon', name: '克雷色利亚', hp: 120,
  energyType: 'psychic', weakness: 'dark', resistance: 'fighting', retreatCost: 1, stage: 'basic',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_克雷色利亚'],
  attacks: [
    { name: '月光逆动', cost: [{ type: 'psychic', amount: 1 }], damage: 0, effect: '选择放置于自己所有宝可梦身上的伤害指示物各2个，转放于对手的1只宝可梦身上。' },
    { name: '月光爆破', cost: [{ type: 'psychic', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 110 }
  ],
};

export const 沙奈朵ex_吼叫尾: PokemonCard = {
  id: '沙奈朵ex_吼叫尾', type: 'pokemon', name: '吼叫尾', hp: 90,
  energyType: 'psychic', weakness: 'dark', resistance: 'fighting', retreatCost: 1, stage: 'basic',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_吼叫尾'],
  attacks: [
    { name: '巴掌', cost: [{ type: 'psychic', amount: 1 }], damage: 30 },
    { name: '凶暴吼叫', cost: [{ type: 'psychic', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 0, effect: '给对手的1只宝可梦，造成这只宝可梦身上放置的伤害指示物数量×20伤害。[备战宝可梦不计算弱点、抗性。]' }
  ],
};

export const 沙奈朵ex_振翼发: PokemonCard = {
  id: '沙奈朵ex_振翼发', type: 'pokemon', name: '振翼发', hp: 90,
  energyType: 'psychic', weakness: 'steel', retreatCost: 1, stage: 'basic',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_振翼发'],
  ability: { name: '暗夜振翼', description: '只要这只宝可梦在战斗场上，对手战斗宝可梦的特性（除「暗夜振翼」外），全部消除。' },
  attacks: [
    { name: '飞来横祸', cost: [{ type: 'colorless', amount: 3 }], damage: 90, effect: '将2个伤害指示物，以任意方式放置于对手的备战宝可梦身上。' }
  ],
};

export const 沙奈朵ex_钥圈儿: PokemonCard = {
  id: '沙奈朵ex_钥圈儿', type: 'pokemon', name: '钥圈儿', hp: 70,
  energyType: 'psychic', weakness: 'steel', retreatCost: 1, stage: 'basic',
  prizeValue: 1, imageColor: '#A040A0', cardImage: cardImages['沙奈朵ex_钥圈儿'],
  ability: { name: '恶作剧之锁', description: '只要这只宝可梦在战斗场上，双方场上【基础】宝可梦的特性（除「恶作剧之锁」外），全部消除。' },
  attacks: [
    { name: '狙落', cost: [{ type: 'colorless', amount: 1 }], damage: 10, effect: '在造成伤害前，将放于对手战斗宝可梦身上的「宝可梦道具」放于弃牌区。' }
  ],
};

export const 飘飘球: PokemonCard = {
  id: '飘飘球', type: 'pokemon', name: '飘飘球', hp: 70,
  energyType: 'psychic',  weakness: 'dark',  resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['飘飘球'],
  attacks: [
    { name: '起风', cost: [{ type: 'colorless', amount: 2 }], damage: 10, effect: '造成10点伤害' },
    { name: '气球炸弹', cost: [{ type: 'psychic', amount: 2 }], damage: 30, effect: '造成这只宝可梦身上放置的伤害指示物数量×30伤害。' }
  ],
};

export const 光辉甲贺忍蛙: PokemonCard = {
  id: '光辉甲贺忍蛙', type: 'pokemon', name: '光辉甲贺忍蛙', hp: 130,
  energyType: 'water',  weakness: 'electric', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['光辉甲贺忍蛙'],
  ability: { name: '隐藏牌', description: '在自己的回合，如果将自己手牌中的1张能量放于弃牌区的话，则可使用1次。从自己牌库上方抽取2张卡牌。' },
  attacks: [
    { name: '月光手里剑', cost: [{ type: 'water', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 0, effect: '将附着于这只宝可梦身上的2个能量放于弃牌区，给对手的2只宝可梦，各造成90点伤害。[备战宝可梦不计算弱点、抗性。]' }
  ],
};

export const 猛雷鼓ex: PokemonCard = {
  id: '猛雷鼓ex', type: 'pokemon', name: '猛雷鼓ex', hp: 240,
  energyType: 'colorless', stage: 'basic', retreatCost: 3,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['猛雷鼓ex'],
  isEx: true,
  attacks: [
    { name: '飞溅咆哮', cost: [{ type: 'colorless', amount: 1 }], damage: 0, effect: '将自己的手牌全部放于弃牌区，从牌库上方抽取6张卡牌。' },
    { name: '极雷轰', cost: [{ type: 'electric', amount: 1 }, { type: 'fire', amount: 1 }], damage: 70, effect: '将自己场上宝可梦身上附着的任意数量的基本能量放于弃牌区，造成其张数×70伤害。' }
  ],
};

export const 厄诡椪_碧草面具ex: PokemonCard = {
  id: '厄诡椪_碧草面具ex', type: 'pokemon', name: '厄诡椪 碧草面具ex', hp: 210,
  energyType: 'grass',  weakness: 'fighting', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['厄诡椪 碧草面具ex'],
  isEx: true,
  ability: { name: '碧草之舞', description: '在自己的回合可以使用1次。选择自己手牌中的1张「基本【草】能量」，附着于这只宝可梦身上。然后，从自己牌库上方抽取1张卡牌。' },
  attacks: [
    { name: '万叶阵雨', cost: [{ type: 'grass', amount: 3 }], damage: 30, effect: '追加造成双方战斗宝可梦身上附着的能量数量×30伤害。' }
  ],
};

export const 怒鹦哥ex: PokemonCard = {
  id: '怒鹦哥ex', type: 'pokemon', name: '怒鹦哥ex', hp: 160,
  energyType: 'colorless',  weakness: 'electric',  resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['怒鹦哥ex'],
  isEx: true,
  ability: { name: '英武重抽', description: '只有在最初的自己的回合可以使用1次。将自己的手牌全部放于弃牌区，从牌库上方抽取6张卡牌。在这个回合，如果已经使用了其他的「英武重抽」的话，则无法使用这个特性。' },
  attacks: [
    { name: '鼓足干劲', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '选择自己弃牌区中最多2张基本能量，附着于1只备战宝可梦身上。' }
  ],
};

export const 吉雉鸡ex: PokemonCard = {
  id: '吉雉鸡ex', type: 'pokemon', name: '吉雉鸡ex', hp: 210,
  energyType: 'dark',  weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['吉雉鸡ex'],
  isEx: true,
  ability: { name: '化危为吉', description: '在上一个对手的回合，如果自己的宝可梦【昏厥】的话，则在自己的回合可以使用1次。从自己牌库上方抽取3张卡牌。在这个回合，如果已经使用了其他的「化危为吉」的话，则无法使用这个特性。' },
  attacks: [
    { name: '残忍箭矢', cost: [{ type: 'colorless', amount: 3 }], damage: 100, effect: '选择对手的1只宝可梦造成100伤害（狙击，不计弱点抗性）' }
  ],
};

export const 沙铁皮: PokemonCard = {
  id: '沙铁皮', type: 'pokemon', name: '沙铁皮', hp: 120,
  energyType: 'fire',  weakness: 'grass', stage: 'basic', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['沙铁皮'],
  attacks: [
    { name: '磁场炸裂', cost: [{ type: 'fire', amount: 1 }], damage: 20, effect: '如果自己场上有3个及以上能量的话，则追加造成70伤害。这个招式的伤害不计算弱点。' },
    { name: '力量宝石', cost: [{ type: 'fire', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 60, effect: '造成60点伤害' }
  ],
};

export const 爬地翅: PokemonCard = {
  id: '爬地翅', type: 'pokemon', name: '爬地翅', hp: 140,
  energyType: 'fire',  weakness: 'psychic', stage: 'basic', retreatCost: 3,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['爬地翅'],
  attacks: [
    { name: '踏平', cost: [{ type: 'fire', amount: 1 }], damage: 0, effect: '将对手牌库上方1张卡牌放于弃牌区。' },
    { name: '烫伤怒涛', cost: [{ type: 'fire', amount: 2 }], damage: 120, effect: '给这只宝可梦也造成90伤害。令对手的战斗宝可梦陷入【灼伤】状态。' }
  ],
};

export const 多龙梅西亚: PokemonCard = {
  id: '多龙梅西亚', type: 'pokemon', name: '多龙梅西亚', hp: 70,
  energyType: 'colorless', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['多龙梅西亚'],
  attacks: [
    { name: '小哀怨', cost: [{ type: 'psychic', amount: 1 }], damage: 10, effect: '造成10点伤害' },
    { name: '咬住', cost: [{ type: 'fire', amount: 1 }, { type: 'psychic', amount: 1 }], damage: 40, effect: '造成40点伤害' }
  ],
};

export const 多龙巴鲁托ex: PokemonCard = {
  id: '多龙巴鲁托ex', type: 'pokemon', name: '多龙巴鲁托ex', hp: 320,
  energyType: 'colorless', stage: 'stage2',  evolvesFrom: '多龙奇', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['多龙巴鲁托ex'],
  isEx: true,
  attacks: [
    { name: '喷射头击', cost: [{ type: 'colorless', amount: 1 }], damage: 70, effect: '造成70点伤害' },
    { name: '幻影潜袭', cost: [{ type: 'fire', amount: 1 }, { type: 'psychic', amount: 1 }], damage: 200, effect: '将6个伤害指示物，以任意方式放置于对手的备战宝可梦身上。' }
  ],
};

export const 多龙奇: PokemonCard = {
  id: '多龙奇', type: 'pokemon', name: '多龙奇', hp: 90,
  energyType: 'colorless', stage: 'stage1',  evolvesFrom: '多龙梅西亚', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['多龙奇'],
  ability: { name: '侦察指令', description: '在自己的回合可以使用1次。查看自己牌库上方2张卡牌，选择其中1张卡牌，加入手牌。将剩余的卡牌，放回牌库下方。' },
  attacks: [
    { name: '龙之头击', cost: [{ type: 'fire', amount: 1 }, { type: 'psychic', amount: 1 }], damage: 70, effect: '造成70点伤害' }
  ],
};

export const 夜巡灵: PokemonCard = {
  id: '夜巡灵', type: 'pokemon', name: '夜巡灵', hp: 60,
  energyType: 'psychic',  weakness: 'dark',  resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['夜巡灵'],
  attacks: [
    { name: '渡魂', cost: [{ type: 'psychic', amount: 1 }], damage: 0, effect: '选择自己弃牌区中最多3张「夜巡灵」，放于备战区。' },
    { name: '喃喃自语', cost: [{ type: 'psychic', amount: 2 }], damage: 30, effect: '造成30点伤害' }
  ],
};

export const 黑夜魔灵: PokemonCard = {
  id: '黑夜魔灵', type: 'pokemon', name: '黑夜魔灵', hp: 160,
  energyType: 'psychic',  weakness: 'dark',  resistance: 'fire', stage: 'stage2',  evolvesFrom: '彷徨夜灵', retreatCost: 3,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['黑夜魔灵'],
  ability: { name: '咒怨炸弹', description: '在自己的回合可以使用1次，如果使用了，则令这只宝可梦【昏厥】。给对手的1只宝可梦身上，放置13个伤害指示物。' },
  attacks: [
    { name: '影子束缚', cost: [{ type: 'psychic', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 150, effect: '在下一个对手的回合，受到这个招式影响的宝可梦，无法撤退。' }
  ],
};

export const 洛托姆V: PokemonCard = {
  id: '洛托姆V', type: 'pokemon', name: '洛托姆V', hp: 190,
  energyType: 'electric',  weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['洛托姆V'],
  ability: { name: '快速充电', description: '在自己的回合可以使用1次，如果使用了，则自己的回合结束。从自己牌库上方抽取3张卡牌。' },
  attacks: [
    { name: '废品短路', cost: [{ type: 'electric', amount: 2 }], damage: 40, effect: '将自己弃牌区中任意数量的「宝可梦道具」放于放逐区，追加造成其张数×40点伤害。' }
  ],
};

export const 彷徨夜灵: PokemonCard = {
  id: '彷徨夜灵', type: 'pokemon', name: '彷徨夜灵', hp: 90,
  energyType: 'psychic',  weakness: 'dark',  resistance: 'fire', stage: 'stage1',  evolvesFrom: '夜巡灵', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['彷徨夜灵'],
  ability: { name: '咒怨炸弹', description: '在自己的回合可以使用1次，如果使用了，则令这只宝可梦【昏厥】。给对手的1只宝可梦身上，放置5个伤害指示物。' },
  attacks: [
    { name: '磷火', cost: [{ type: 'psychic', amount: 2 }], damage: 50, effect: '造成50点伤害' }
  ],
};

export const 霓虹鱼V: PokemonCard = {
  id: '霓虹鱼V', type: 'pokemon', name: '霓虹鱼V', hp: 170,
  energyType: 'water',  weakness: 'electric', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['霓虹鱼V'],
  ability: { name: '夜光信号', description: '在自己的回合，当将这张卡牌从手牌使出放于备战区时，可使用1次。选择自己牌库中的1张支援者，在给对手看过之后，加入手牌。并重洗牌库。' },
  attacks: [
    { name: '水流回转', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 120, effect: '将这只宝可梦，以及放于其身上的所有卡牌，放回自己的牌库并重洗牌库。' }
  ],
};

export const 光辉胡地: PokemonCard = {
  id: '光辉胡地', type: 'pokemon', name: '光辉胡地', hp: 130,
  energyType: 'psychic',  weakness: 'dark',  resistance: 'fire', stage: 'basic', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['光辉胡地'],
  ability: { name: '伤痛汤匙', description: '在自己的回合可以使用1次。选择对手场上1只宝可梦身上放置的最多2个伤害指示物，转放于对手1只其他宝可梦身上。' },
  attacks: [
    { name: '意志控制者', cost: [{ type: 'psychic', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 20, effect: '造成对手手牌张数×20点伤害。' }
  ],
};

export const 小火龙: PokemonCard = {
  id: '小火龙', type: 'pokemon', name: '小火龙', hp: 70,
  energyType: 'fire',  weakness: 'water', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['小火龙'],
  attacks: [
    { name: '烧光', cost: [{ type: 'fire', amount: 1 }], damage: 0, effect: '将场上的竞技场放于弃牌区。' },
    { name: '吐火', cost: [{ type: 'fire', amount: 2 }], damage: 30, effect: '造成30点伤害' }
  ],
};

export const 喷火龙ex: PokemonCard = {
  id: '喷火龙ex', type: 'pokemon', name: '喷火龙ex', hp: 330,
  energyType: 'dark',  weakness: 'grass', stage: 'stage2',  evolvesFrom: '火恐龙', retreatCost: 2,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['喷火龙ex'],
  isEx: true,
  ability: { name: '烈炎支配', description: '在自己的回合，当将这张卡牌从手牌使出并进行进化时，可使用1次。选择自己牌库中最多3张「基本【火】能量」，以任意方式附着于自己的宝可梦身上。并重洗牌库。' },
  attacks: [
    { name: '燃烧黑暗', cost: [{ type: 'fire', amount: 2 }], damage: 180, effect: '追加造成对手已经获得的奖赏卡张数×30伤害。' }
  ],
};

export const 大比鸟ex: PokemonCard = {
  id: '大比鸟ex', type: 'pokemon', name: '大比鸟ex', hp: 280,
  energyType: 'colorless',  weakness: 'electric',  resistance: 'fire', stage: 'stage2',  evolvesFrom: '比比鸟', retreatCost: 0,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['大比鸟ex'],
  isEx: true,
  ability: { name: '音速搜索', description: '在自己的回合可以使用1次。选择自己牌库中任意1张卡牌，加入手牌。并重洗牌库。在这个回合，如果已经使用了其他的「音速搜索」的话，则无法使用这个特性。' },
  attacks: [
    { name: '狂风呼啸', cost: [{ type: 'colorless', amount: 2 }], damage: 120, effect: '若希望，可将场上的竞技场放于弃牌区。' }
  ],
};

export const 波波: PokemonCard = {
  id: '波波', type: 'pokemon', name: '波波', hp: 60,
  energyType: 'colorless',  weakness: 'electric',  resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['波波'],
  attacks: [
    { name: '起风', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '造成20点伤害' }
  ],
};

export const 光辉喷火龙: PokemonCard = {
  id: '光辉喷火龙', type: 'pokemon', name: '光辉喷火龙', hp: 160,
  energyType: 'fire',  weakness: 'water', stage: 'basic', retreatCost: 3,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['光辉喷火龙'],
  ability: { name: '振奋之心', description: '这只宝可梦使用招式所需能量会减少与对手已经获得的奖赏卡张数相同数量的【无】能量。' },
  attacks: [
    { name: '炎爆', cost: [{ type: 'fire', amount: 1 }, { type: 'colorless', amount: 4 }], damage: 250, effect: '在下一个自己的回合，这只宝可梦无法使用「炎爆」。' }
  ],
};

export const 火恐龙: PokemonCard = {
  id: '火恐龙', type: 'pokemon', name: '火恐龙', hp: 90,
  energyType: 'fire',  weakness: 'water', stage: 'stage1',  evolvesFrom: '小火龙', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['火恐龙'],
  ability: { name: '闪焰之幕', description: '这只宝可梦，不受到对手宝可梦所使用招式的效果影响。' },
  attacks: [
    { name: '烈焰', cost: [{ type: 'fire', amount: 2 }], damage: 50, effect: '造成50点伤害' }
  ],
};

export const 玛纳霏: PokemonCard = {
  id: '玛纳霏', type: 'pokemon', name: '玛纳霏', hp: 70,
  energyType: 'water',  weakness: 'electric', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['玛纳霏'],
  ability: { name: '浪花水帘', description: '只要这只宝可梦在场上，自己所有的备战宝可梦，不会受到对手招式的伤害。' },
  attacks: [
    { name: '泼水', cost: [{ type: 'water', amount: 1 }], damage: 20, effect: '造成20点伤害' }
  ],
};

export const 密勒顿ex: PokemonCard = {
  id: '密勒顿ex', type: 'pokemon', name: '密勒顿ex', hp: 220,
  energyType: 'electric',  weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['密勒顿ex'],
  isEx: true,
  ability: { name: '串联装置', description: '在自己的回合可以使用1次。选择自己牌库中最多2张【雷】属性的【基础】宝可梦，放于备战区。并重洗牌库。' },
  attacks: [
    { name: '光子引爆', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 220, effect: '在下一个自己的回合，这只宝可梦无法使用招式。' }
  ],
};

export const 铁臂膀ex: PokemonCard = {
  id: '铁臂膀ex', type: 'pokemon', name: '铁臂膀ex', hp: 230,
  energyType: 'electric',  weakness: 'fire', stage: 'basic', retreatCost: 4,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['铁臂膀ex'],
  isEx: true,
  attacks: [
    { name: '臂膀压制', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 160, effect: '造成160点伤害' },
    { name: '多谢款待', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 3 }], damage: 120, effect: '如果因为这个招式的伤害，对手的宝可梦【昏厥】的话，则多拿取1张奖赏卡。' }
  ],
};

export const 雷公V: PokemonCard = {
  id: '雷公V', type: 'pokemon', name: '雷公V', hp: 200,
  energyType: 'electric',  weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['雷公V'],
  ability: { name: '瞬步', description: '如果这只宝可梦在战斗场上的话，则在自己的回合可以使用1次。从自己的牌库上方抽取1张卡牌。' },
  attacks: [
    { name: '雷电回旋曲', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 20, effect: '追加造成双方备战宝可梦数量×20点伤害。' }
  ],
};

export const 铁包袱: PokemonCard = {
  id: '铁包袱', type: 'pokemon', name: '铁包袱', hp: 100,
  energyType: 'water',  weakness: 'electric', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['铁包袱'],
  ability: { name: '强力吹风机', description: '如果这只宝可梦在备战区的话，则在自己的回合可以使用1次。将对手的战斗宝可梦与备战宝可梦互换（放于战斗场的宝可梦由对手选择）。然后，将这只宝可梦，以及放于其身上的所有卡牌，放于弃牌区。' },
  attacks: [
    { name: '冷却喷射', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 80, effect: '在下一个对手的回合，受到这个招式影响的进化宝可梦，无法使用招式。' }
  ],
};

export const 梦幻ex: PokemonCard = {
  id: '梦幻ex', type: 'pokemon', name: '梦幻ex', hp: 180,
  energyType: 'psychic',  weakness: 'dark',  resistance: 'fire', stage: 'basic', retreatCost: 0,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['梦幻ex'],
  isEx: true,
  ability: { name: '再起动', description: '在自己的回合可以使用1次。从牌库上方抽取卡牌，直到自己的手牌变为3张为止。' },
  attacks: [
    { name: '基因侵入', cost: [{ type: 'colorless', amount: 3 }], damage: 0, effect: '选择对手战斗宝可梦所拥有的1个招式，作为这个招式使用。' }
  ],
};

export const 月月熊_赫月ex: PokemonCard = {
  id: '月月熊_赫月ex', type: 'pokemon', name: '月月熊 赫月ex', hp: 260,
  energyType: 'colorless',  weakness: 'fire', stage: 'basic', retreatCost: 3,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['月月熊 赫月ex'],
  isEx: true,
  ability: { name: '老练招式', description: '这只宝可梦使用「血月」所需能量会减少与对手已经获得的奖赏卡张数相同数量的【无】能量。' },
  attacks: [
    { name: '血月', cost: [{ type: 'colorless', amount: 5 }], damage: 240, effect: '在下一个自己的回合，这只宝可梦无法使用招式。' }
  ],
};

export const 闪电鸟: PokemonCard = {
  id: '闪电鸟', type: 'pokemon', name: '闪电鸟', hp: 120,
  energyType: 'electric',  weakness: 'fire', stage: 'basic', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['闪电鸟'],
  ability: { name: '电气象征', description: '只要这只宝可梦在场上，自己【雷】属性的【基础】宝可梦（除「闪电鸟」外）使用的招式，给对手战斗宝可梦造成的伤害「+10」。' },
  attacks: [
    { name: '雷电球', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 110, effect: '造成110点伤害' }
  ],
};

export const 雷丘V: PokemonCard = {
  id: '雷丘V', type: 'pokemon', name: '雷丘V', hp: 200,
  energyType: 'electric',  weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['雷丘V'],
  attacks: [
    { name: '快速充能', cost: [{ type: 'electric', amount: 1 }], damage: 0, effect: '这个招式，即使是先攻玩家的最初回合也可以使用。选择自己牌库中的1张【雷】能量，附着于这只宝可梦身上。并重洗牌库。' },
    { name: '强劲电光', cost: [{ type: 'electric', amount: 2 }], damage: 60, effect: '将附着于自己场上宝可梦身上任意数量的【雷】能量放于弃牌区，造成其张数×60点伤害。' }
  ],
};

export const 始祖大鸟: PokemonCard = {
  id: '始祖大鸟', type: 'pokemon', name: '始祖大鸟', hp: 150,
  energyType: 'colorless',  weakness: 'electric',  resistance: 'fire', stage: 'stage2',  evolvesFrom: '始祖小鸟', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['始祖大鸟'],
  ability: { name: '原始涡轮', description: '在自己的回合可以使用1次。选择自己牌库中最多2张特殊能量，附着于自己的1只宝可梦身上。并重洗牌库。' },
  attacks: [
    { name: '高速之翼', cost: [{ type: 'colorless', amount: 3 }], damage: 120, effect: '造成120点伤害' }
  ],
};

export const 洛奇亚V: PokemonCard = {
  id: '洛奇亚V', type: 'pokemon', name: '洛奇亚V', hp: 220,
  energyType: 'colorless',  weakness: 'electric',  resistance: 'fire', stage: 'basic', retreatCost: 2,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['洛奇亚V'],
  attacks: [
    { name: '读风', cost: [{ type: 'colorless', amount: 1 }], damage: 0, effect: '将自己的1张手牌放于弃牌区。然后，从自己牌库上方抽取3张卡牌。' },
    { name: '气旋俯冲', cost: [{ type: 'colorless', amount: 4 }], damage: 130, effect: '若希望，可将场上的竞技场放于弃牌区。' }
  ],
};

export const 洛奇亚VSTAR: PokemonCard = {
  id: '洛奇亚VSTAR', type: 'pokemon', name: '洛奇亚VSTAR', hp: 280,
  energyType: 'colorless',  weakness: 'electric',  resistance: 'fire', stage: 'stage1',  evolvesFrom: '洛奇亚V', retreatCost: 2,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['洛奇亚VSTAR'],
  isVStar: true,
  ability: { name: '星耀汇聚', description: '在自己的回合可以使用。选择自己弃牌区中最多2张【无】宝可梦（除「拥有规则的宝可梦」外），放于备战区。[对战中，己方的【VSTAR】力量只能使用1次。]' },
  attacks: [
    { name: '风暴俯冲', cost: [{ type: 'colorless', amount: 4 }], damage: 220, effect: '若希望，可将场上的竞技场放于弃牌区。' }
  ],
};

export const 奇诺栗鼠: PokemonCard = {
  id: '奇诺栗鼠', type: 'pokemon', name: '奇诺栗鼠', hp: 110,
  energyType: 'colorless',  weakness: 'fire', stage: 'stage1',  evolvesFrom: '泡沫栗鼠', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['奇诺栗鼠'],
  attacks: [
    { name: '重掴', cost: [{ type: 'colorless', amount: 1 }], damage: 30, effect: '造成30点伤害' },
    { name: '特殊滚动', cost: [{ type: 'colorless', amount: 2 }], damage: 70, effect: '造成这只宝可梦身上附着的特殊能量张数×70伤害。' }
  ],
};

export const 泡沫栗鼠: PokemonCard = {
  id: '泡沫栗鼠', type: 'pokemon', name: '泡沫栗鼠', hp: 70,
  energyType: 'colorless',  weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['泡沫栗鼠'],
  attacks: [
    { name: '敲打', cost: [{ type: 'colorless', amount: 1 }], damage: 10, effect: '造成10点伤害' },
    { name: '扫除', cost: [{ type: 'colorless', amount: 2 }], damage: 0, effect: '选择放于对手场上宝可梦身上最多2张「宝可梦道具」，放于弃牌区。' }
  ],
};

export const 厄诡椪_水井面具ex: PokemonCard = {
  id: '厄诡椪_水井面具ex', type: 'pokemon', name: '厄诡椪 水井面具ex', hp: 210,
  energyType: 'water',  weakness: 'electric', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['厄诡椪 水井面具ex'],
  isEx: true,
  attacks: [
    { name: '啜泣', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '在下一个对手的回合，受到这个招式影响的宝可梦，无法撤退。' },
    { name: '激流水泵', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 100, effect: '若希望，可选择这只宝可梦身上附着的3个能量，放回牌库并重洗牌库。在这种情况下，给对手的1只备战宝可梦，也造成120伤害。[备战宝可梦不计算弱点、抗性。]' }
  ],
};

function _shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type EffectFn = (state: GameState, side: 'player' | 'opponent') => GameState;

const sharedEffects: Record<string, EffectFn> = {};

function registerEffect(name: string, fn: EffectFn) { sharedEffects[name] = fn; }

function getEffect(name: string): EffectFn {
  return (state, side) => {
    const fn = sharedEffects[name];
    return fn ? fn(state, side) : state;
  };
}

// ====== Trainer Cards ======
export const 奇树: TrainerCard = {
  id: '奇树', type: 'trainer', name: '奇树',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const oppSide = side === 'player' ? 'opponent' : 'player';
    const self = { ...s[side] };
    const opp = { ...s[oppSide] };
    self.deck = _shuffle([...self.deck, ...self.hand]);
    self.hand = [];
    opp.deck = _shuffle([...opp.deck, ...opp.hand]);
    opp.hand = [];
    const selfDraw = self.prizes.length;
    for (let i = 0; i < selfDraw && self.deck.length > 0; i++) self.hand.push(self.deck.shift()!);
    const oppDraw = opp.prizes.length;
    for (let i = 0; i < oppDraw && opp.deck.length > 0; i++) opp.hand.push(opp.deck.shift()!);
    if (side === 'player') { s.player = self; s.opponent = opp; }
    else { s.opponent = self; s.player = opp; }
    return s;
  },
};

export const 友好宝芬: TrainerCard = {
  id: '友好宝芬', type: 'trainer', name: '友好宝芬',
  description: '选择自己牌库中，最多2张HP在「70」及以下的【基础】宝可梦，放于备战区。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const deck = [...self.deck];
    const bench = [...self.bench];
    let placed = 0;
    for (let i = 0; i < deck.length && placed < 2; i++) {
      if (bench.length >= MAX_BENCH) break;
      const c = deck[i];
      if (c.type === 'pokemon' && c.stage === 'basic' && c.hp <= 70) {
        bench.push({ card: c, currentHp: c.hp, attachedEnergy: [], damageCounters: 0 });
        deck.splice(i, 1);
        i--;
        placed++;
      }
    }
    self.deck = _shuffle(deck);
    self.bench = bench;
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 派帕: TrainerCard = {
  id: '派帕', type: 'trainer', name: '派帕',
  description: '选择自己牌库中「物品」和「宝可梦道具」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const deck = [...self.deck];
    const hand = [...self.hand];
    const itemIdx = deck.findIndex(c => c.type === 'trainer' && (c as TrainerCard).trainerType === 'item');
    if (itemIdx !== -1) hand.push(deck.splice(itemIdx, 1)[0]);
    const toolIdx = deck.findIndex(c => c.type === 'trainer' && (c as TrainerCard).trainerType === 'tool');
    if (toolIdx !== -1) hand.push(deck.splice(toolIdx, 1)[0]);
    self.hand = hand;
    self.deck = _shuffle(deck);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 大地容器: TrainerCard = {
  id: '大地容器', type: 'trainer', name: '大地容器',
  description: '这张卡牌，只有将自己的1张手牌放于弃牌区后才可使用。  选择自己牌库中最多2张基本能量，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const hand = [...self.hand];
    const discard = [...self.discard];
    if (hand.length > 0) discard.push(hand.pop()!);
    const deck = [...self.deck];
    let found = 0;
    for (let i = 0; i < deck.length && found < 2; i++) {
      if (deck[i].type === 'energy' && !(deck[i] as EnergyCard).isSpecial) {
        hand.push(deck.splice(i, 1)[0]);
        i--;
        found++;
      }
    }
    self.hand = hand;
    self.discard = discard;
    self.deck = _shuffle(deck);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 高级球: TrainerCard = {
  id: '高级球', type: 'trainer', name: '高级球',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。  选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const hand = [...self.hand];
    const discard = [...self.discard];
    for (let i = 0; i < 2 && hand.length > 0; i++) discard.push(hand.pop()!);
    const deck = [...self.deck];
    const idx = deck.findIndex(c => c.type === 'pokemon');
    if (idx !== -1) hand.push(deck.splice(idx, 1)[0]);
    self.hand = hand;
    self.discard = discard;
    self.deck = _shuffle(deck);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 反击捕捉器: TrainerCard = {
  id: '反击捕捉器', type: 'trainer', name: '反击捕捉器',
  description: '这张卡牌，只有在自己的剩余奖赏卡张数，比对手的剩余奖赏卡张数多时才可使用。  选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = s[side];
    const opp = side === 'player' ? { ...s.opponent } : { ...s.player };
    if (self.prizes.length <= opp.prizes.length) return s;
    if (!opp.active || opp.bench.length === 0) return s;
    const bench = [...opp.bench];
    const oldActive = opp.active;
    opp.active = bench.shift()!;
    bench.push(oldActive);
    opp.bench = bench;
    if (side === 'player') s.opponent = opp; else s.player = opp;
    return s;
  },
};

export const 夜间担架: TrainerCard = {
  id: '夜间担架', type: 'trainer', name: '夜间担架',
  description: '选择自己弃牌区中的1张宝可梦或1张基本能量，在给对手看过之后，加入手牌。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const discard = [...self.discard];
    let idx = discard.findIndex(c => c.type === 'pokemon');
    if (idx === -1) idx = discard.findIndex(c => c.type === 'energy' && !(c as EnergyCard).isSpecial);
    if (idx !== -1) {
      self.hand = [...self.hand, discard.splice(idx, 1)[0]];
      self.discard = discard;
    }
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 招式学习器_进化: TrainerCard = {
  id: '招式学习器_进化', type: 'trainer', name: '招式学习器 进化',
  description: '身上放有这张卡牌的宝可梦，可以使用这张卡牌上的招式。[需要满足使用招式所需能量。] 放于宝可梦身上的这张卡牌，将在自己的回合结束时被放于弃牌区。  【无】 进化 选择自己最多2只备战宝可梦，从自己牌库中选择从该宝可梦进化而来的卡牌各1张，各...',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 深钵镇: TrainerCard = {
  id: '深钵镇', type: 'trainer', name: '深钵镇',
  description: '双方玩家，每次在自己的回合有1次机会，可选择自己牌库中的1张【基础】宝可梦（除「拥有规则的宝可梦」外），放于备战区。并重洗牌库。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 勇气护符: TrainerCard = {
  id: '勇气护符', type: 'trainer', name: '勇气护符',
  description: '身上放有这张卡牌的【基础】宝可梦的最大HP「+50」。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 巢穴球: TrainerCard = {
  id: '巢穴球', type: 'trainer', name: '巢穴球',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    if (self.bench.length >= MAX_BENCH) {
      if (side === 'player') s.player = self; else s.opponent = self;
      return s;
    }
    const deck = [...self.deck];
    const idx = deck.findIndex(c => c.type === 'pokemon' && c.stage === 'basic');
    if (idx !== -1) {
      const card = deck.splice(idx, 1)[0] as PokemonCard;
      self.bench = [...self.bench, { card, currentHp: card.hp, attachedEnergy: [], damageCounters: 0 }];
    }
    self.deck = _shuffle(deck);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 厉害钓竿: TrainerCard = {
  id: '厉害钓竿', type: 'trainer', name: '厉害钓竿',
  description: '选择自己弃牌区中的宝可梦和基本能量合计最多3张，在给对手看过之后，放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const discard = [...self.discard];
    const toReturn: Card[] = [];
    for (let i = discard.length - 1; i >= 0 && toReturn.length < 3; i--) {
      if (discard[i].type === 'pokemon' || (discard[i].type === 'energy' && !(discard[i] as EnergyCard).isSpecial)) {
        toReturn.push(discard.splice(i, 1)[0]);
      }
    }
    self.discard = discard;
    self.deck = _shuffle([...self.deck, ...toReturn]);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 弗图博士的剧本: TrainerCard = {
  id: '弗图博士的剧本', type: 'trainer', name: '弗图博士的剧本',
  description: '选择自己场上的1只宝可梦，放回手牌。（除宝可梦以外的卡牌，全部放于弃牌区。）',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const p = side === 'player' ? { ...s.player } : { ...s.opponent };
    const bench = [...p.bench];
    if (bench.length > 0) {
      const target = bench.shift()!;
      p.hand = [...p.hand, target.card];
      p.bench = bench;
    } else if (p.active) {
      p.hand = [...p.hand, p.active.card];
      p.active = null;
    }
    if (side === 'player') s.player = p; else s.opponent = p;
    return s;
  },
};

export const 洗翠的沉重球: TrainerCard = {
  id: '洗翠的沉重球', type: 'trainer', name: '洗翠的沉重球',
  description: '查看自己所有反面朝上的奖赏卡。选择其中1张【基础】宝可梦，在给对手看过之后，与这张「洗翠的沉重球」互换，加入手牌。将查看过的奖赏卡及被换入的卡牌反面朝上重洗过后，作为奖赏卡放置。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 老大的指令: TrainerCard = {
  id: '老大的指令', type: 'trainer', name: '老大的指令',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const opp = side === 'player' ? { ...s.opponent } : { ...s.player };
    if (!opp.active || opp.bench.length === 0) return s;
    const bench = [...opp.bench];
    const oldActive = opp.active;
    opp.active = bench.shift()!;
    bench.push(oldActive);
    opp.bench = bench;
    if (side === 'player') s.opponent = opp; else s.player = opp;
    return s;
  },
};

export const 秘密箱: TrainerCard = {
  id: '秘密箱', type: 'trainer', name: '秘密箱',
  description: '这张卡牌，只有将自己的3张手牌放于弃牌区后才可使用。   选择自己牌库中「物品」「宝可梦道具」「支援者」「竞技场」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 博士的研究: TrainerCard = {
  id: '博士的研究', type: 'trainer', name: '博士的研究',
  description: '将自己的手牌全部放于弃牌区，从牌库上方抽取7张卡牌。',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    self.discard = [...self.discard, ...self.hand];
    self.hand = [];
    const deck = [...self.deck];
    for (let i = 0; i < 7 && deck.length > 0; i++) self.hand.push(deck.shift()!);
    self.deck = deck;
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 招式学习器_退化: TrainerCard = {
  id: '招式学习器_退化', type: 'trainer', name: '招式学习器 退化',
  description: '身上放有这张卡牌的宝可梦，可以使用这张卡牌上的招式。[需要满足使用招式所需能量。] 放于宝可梦身上的这张卡牌，将在自己的回合结束时被放于弃牌区。  【无】 退化 从对手所有已经进化的宝可梦身上，各移除1张「进化卡」使其退化。将被移除的卡牌，...',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 神奇糖果: TrainerCard = {
  id: '神奇糖果', type: 'trainer', name: '神奇糖果',
  description: '选择自己手牌中的1张【2阶进化】宝可梦，放于自己场上能够进化成该宝可梦的【基础】宝可梦身上，跳过【1阶进化】进行进化。',
  trainerType: 'item',
  effectFn: (state, side) => rareCandyEvolve(state, side),
};

export const 奥琳博士的气魄: TrainerCard = {
  id: '奥琳博士的气魄', type: 'trainer', name: '奥琳博士的气魄',
  description: '选择自己最多2只「古代」宝可梦，各附着1张弃牌区中的基本能量。然后，从自己牌库上方抽取3张卡牌。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 健行鞋: TrainerCard = {
  id: '健行鞋', type: 'trainer', name: '健行鞋',
  description: '查看自己牌库上方1张卡牌，将那张卡牌加入手牌。或者，将那张卡牌放于弃牌区，从自己牌库上方抽取1张卡牌。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 宝可装置30: TrainerCard = {
  id: '宝可装置30', type: 'trainer', name: '宝可装置3.0',
  description: '查看自己牌库上方7张卡牌，选择其中1张支援者，在给对手看过之后，加入手牌。将剩余的卡牌放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 能量回收: TrainerCard = {
  id: '能量回收', type: 'trainer', name: '能量回收',
  description: '选择自己弃牌区中最多2张基本能量，在给对手看过之后，加入手牌。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const discard = [...self.discard];
    const hand = [...self.hand];
    let found = 0;
    for (let i = discard.length - 1; i >= 0 && found < 2; i--) {
      if (discard[i].type === 'energy' && !(discard[i] as EnergyCard).isSpecial) {
        hand.push(discard.splice(i, 1)[0]);
        found++;
      }
    }
    self.hand = hand;
    self.discard = discard;
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 宝可梦捕捉器: TrainerCard = {
  id: '宝可梦捕捉器', type: 'trainer', name: '宝可梦捕捉器',
  description: '抛掷1次硬币如果为正面，则选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 交替推车: TrainerCard = {
  id: '交替推车', type: 'trainer', name: '交替推车',
  description: '将自己战斗场上的【基础】宝可梦与备战宝可梦互换。然后，回复被换入备战区的宝可梦「30」点HP。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    if (!self.active || self.bench.length === 0 || self.active.card.stage !== 'basic') return s;
    const bench = [...self.bench];
    const oldActive = { ...self.active };
    self.active = bench.shift()!;
    oldActive.currentHp = Math.min(oldActive.card.hp, oldActive.currentHp + 30);
    bench.push(oldActive);
    self.bench = bench;
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 朋友手册: TrainerCard = {
  id: '朋友手册', type: 'trainer', name: '朋友手册',
  description: '选择自己弃牌区中最多2张支援者，在给对手看过之后，放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const p = side === 'player' ? { ...s.player } : { ...s.opponent };
    const disc = [...p.discard];
    const deck = [...p.deck];
    let recovered = 0;
    for (let i = disc.length - 1; i >= 0 && recovered < 2; i--) {
      if (disc[i].type === 'trainer' && (disc[i] as TrainerCard).trainerType === 'supporter') {
        deck.push(disc.splice(i, 1)[0]);
        recovered++;
      }
    }
    p.discard = disc;
    p.deck = _shuffle(deck);
    if (side === 'player') s.player = p; else s.opponent = p;
    return s;
  },
};

export const 顶尖捕捉器: TrainerCard = {
  id: '顶尖捕捉器', type: 'trainer', name: '顶尖捕捉器',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。然后，将自己的战斗宝可梦与备战宝可梦互换。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 放逐吸尘器: TrainerCard = {
  id: '放逐吸尘器', type: 'trainer', name: '放逐吸尘器',
  description: '这张卡牌，只有将自己的1张手牌，放于放逐区后才可使用。  选择放于双方场上宝可梦身上的「宝可梦道具」以及场上的「竞技场」中的1张，放于放逐区。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const hand = [...self.hand];
    if (hand.length > 0) {
      self.discard = [...self.discard, hand.pop()!];
      self.hand = hand;
    }
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 森林封印石: TrainerCard = {
  id: '森林封印石', type: 'trainer', name: '森林封印石',
  description: '【VSTAR力量·星耀炼金术】选择自己牌库中任意1张卡牌，加入手牌。并重洗牌库。',
  trainerType: 'tool',
  effectFn: (state, side) => {
    const s = { ...state };
    const p = side === 'player' ? { ...s.player } : { ...s.opponent };
    if (p.deck.length > 0) {
      const deck = [...p.deck];
      const hand = [...p.hand];
      hand.push(deck.shift()!);
      p.deck = _shuffle(deck);
      p.hand = hand;
    }
    if (side === 'player') s.player = p; else s.opponent = p;
    return s;
  },
};

export const 璀璨结晶: TrainerCard = {
  id: '璀璨结晶', type: 'trainer', name: '璀璨结晶',
  description: '身上放有这张卡牌的「太晶」宝可梦使用招式时，使用那个招式所需能量，减少1个。（减少的可以是任意属性的能量。）',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 紧急滑板: TrainerCard = {
  id: '紧急滑板', type: 'trainer', name: '紧急滑板',
  description: '身上放有这张卡牌的宝可梦，【撤退】所需能量减少1个。如果那只宝可梦的剩余HP在「30」及以下的话，则【撤退】所需能量，全部消除。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 宝可梦交替: TrainerCard = {
  id: '宝可梦交替', type: 'trainer', name: '宝可梦交替',
  description: '将自己的战斗宝可梦与备战宝可梦互换。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    if (!self.active || self.bench.length === 0) return s;
    const bench = [...self.bench];
    const oldActive = self.active;
    self.active = bench.shift()!;
    bench.push(oldActive);
    self.bench = bench;
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 梅洛可: TrainerCard = {
  id: '梅洛可', type: 'trainer', name: '梅洛可',
  description: '这张卡牌，只有在上一个对手的回合，自己的宝可梦【昏厥】时才可使用。  选择自己弃牌区中的1张「基本【火】能量」，附着于自己的宝可梦身上。然后，从牌库上方抽取卡牌，直到自己的手牌变为6张为止。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 杜娟: TrainerCard = {
  id: '杜娟', type: 'trainer', name: '杜娟',
  description: '这张卡牌，只有在对手的剩余奖赏卡张数在3张以下（包含3张）时才可使用。  双方玩家，各将所有手牌放回牌库并重洗牌库。然后，自己从牌库上方抽取6张卡牌，对手从牌库上方抽取2张卡牌。',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const oppSide = side === 'player' ? 'opponent' : 'player';
    const opp = { ...s[oppSide] };
    if (opp.prizes.length > 3) return s;
    const self = { ...s[side] };
    self.deck = _shuffle([...self.deck, ...self.hand]);
    self.hand = [];
    opp.deck = _shuffle([...opp.deck, ...opp.hand]);
    opp.hand = [];
    for (let i = 0; i < 6 && self.deck.length > 0; i++) self.hand.push(self.deck.shift()!);
    for (let i = 0; i < 2 && opp.deck.length > 0; i++) opp.hand.push(opp.deck.shift()!);
    if (side === 'player') { s.player = self; s.opponent = opp; }
    else { s.opponent = self; s.player = opp; }
    return s;
  },
};

export const 神奥神殿: TrainerCard = {
  id: '神奥神殿', type: 'trainer', name: '神奥神殿',
  description: '双方场上宝可梦身上附有的特殊能量的效果全部消除，被视作1个【无】能量。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 不服输头带: TrainerCard = {
  id: '不服输头带', type: 'trainer', name: '不服输头带',
  description: '如果自己的剩余奖赏卡张数，比对手的剩余奖赏卡张数多的话，则身上放有这张卡牌的宝可梦所使用的招式，给对手的战斗宝可梦造成的伤害「+30」。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 捩木: TrainerCard = {
  id: '捩木', type: 'trainer', name: '捩木',
  description: '选择自己弃牌区中的1张【基础】宝可梦，与自己场上的1只【基础】宝可梦互换（继承所有放于其身上的卡牌、伤害指示物、特殊状态、效果等等）。将被互换的宝可梦放于弃牌区。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 不公印章: TrainerCard = {
  id: '不公印章', type: 'trainer', name: '不公印章',
  description: '这张卡牌，只有在上一个对手的回合，自己的宝可梦【昏厥】时才可使用。  双方玩家，各将所有手牌放回牌库并重洗牌库。然后，自己从牌库上方抽取5张卡牌，对手从牌库上方抽取2张卡牌。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 崩塌的竞技场: TrainerCard = {
  id: '崩塌的竞技场', type: 'trainer', name: '崩塌的竞技场',
  description: '双方玩家可以放于备战区的宝可梦数量，变为4只。［关于变更备战宝可梦的数量的效果，优先执行数量更少的效果。］  （当这张卡牌被放于场上时，备战区有5只以上宝可梦（包含5只）的玩家，将宝可梦放于弃牌区直到备战区宝可梦变为4只为止。放于弃牌区的动...',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 电气发生器: TrainerCard = {
  id: '电气发生器', type: 'trainer', name: '电气发生器',
  description: '查看自己牌库上方5张卡牌，选择其中最多2张「基本【雷】能量」，以任意方式附着于备战区的【雷】宝可梦身上。将剩余的卡牌放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const deck = [...self.deck];
    const top5 = deck.splice(0, Math.min(5, deck.length));
    const bench = [...self.bench];
    let attached = 0;
    for (let i = top5.length - 1; i >= 0 && attached < 2; i--) {
      if (top5[i].type === 'energy' && (top5[i] as EnergyCard).energyType === 'electric') {
        const bIdx = bench.findIndex(b => b.card.energyType === 'electric');
        if (bIdx !== -1) {
          bench[bIdx] = { ...bench[bIdx], attachedEnergy: [...bench[bIdx].attachedEnergy, 'electric'] };
          top5.splice(i, 1);
          attached++;
        }
      }
    }
    self.bench = bench;
    self.deck = _shuffle([...top5, ...deck]);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 城镇百货: TrainerCard = {
  id: '城镇百货', type: 'trainer', name: '城镇百货',
  description: '双方玩家，每次在自己的回合有1次机会，可选择自己牌库中的1张「宝可梦道具」，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 捕获香氛: TrainerCard = {
  id: '捕获香氛', type: 'trainer', name: '捕获香氛',
  description: '抛掷1次硬币。如果为正面则从自己牌库中选择1张进化宝可梦，如果为反面则从自己牌库中选择1张【基础】宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const deck = [...self.deck];
    const heads = Math.random() > 0.5;
    const idx = heads
      ? deck.findIndex(c => c.type === 'pokemon' && (c as PokemonCard).stage !== 'basic')
      : deck.findIndex(c => c.type === 'pokemon' && (c as PokemonCard).stage === 'basic');
    if (idx !== -1) self.hand = [...self.hand, deck.splice(idx, 1)[0]];
    self.deck = _shuffle(deck);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 丹瑜: TrainerCard = {
  id: '丹瑜', type: 'trainer', name: '丹瑜',
  description: '这张卡牌，即使是先攻玩家的最初回合也可以使用。  将自己的手牌全部放于弃牌区，从牌库上方抽取5张卡牌。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 吉尼亚: TrainerCard = {
  id: '吉尼亚', type: 'trainer', name: '吉尼亚',
  description: '选择自己牌库中最多2张进化宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 阻碍之塔: TrainerCard = {
  id: '阻碍之塔', type: 'trainer', name: '阻碍之塔',
  description: '双方所有宝可梦身上放有的「宝可梦道具」的效果，全部消除。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 超级球: TrainerCard = {
  id: '超级球', type: 'trainer', name: '超级球',
  description: '查看自己牌库上方7张卡牌。选择其中1张宝可梦，在给对手看过之后，加入手牌。将剩余的卡牌放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const deck = [...self.deck];
    const top7 = deck.splice(0, Math.min(7, deck.length));
    const idx = top7.findIndex(c => c.type === 'pokemon');
    if (idx !== -1) self.hand = [...self.hand, top7.splice(idx, 1)[0]];
    self.deck = _shuffle([...top7, ...deck]);
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 桌台市: TrainerCard = {
  id: '桌台市', type: 'trainer', name: '桌台市',
  description: '双方玩家，每次在自己的回合有1次机会，可抛掷1次硬币。如果为正面，则选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

// ====== Energy Cards ======
export const 基本超能量: EnergyCard = { id: '基本超能量', type: 'energy', name: '基本超能量', energyType: 'psychic' };
export const 基本恶能量: EnergyCard = { id: '基本恶能量', type: 'energy', name: '基本恶能量', energyType: 'dark' };
export const 基本草能量: EnergyCard = { id: '基本草能量', type: 'energy', name: '基本草能量', energyType: 'grass' };
export const 基本斗能量: EnergyCard = { id: '基本斗能量', type: 'energy', name: '基本斗能量', energyType: 'fighting' };
export const 基本雷能量: EnergyCard = { id: '基本雷能量', type: 'energy', name: '基本雷能量', energyType: 'electric' };
export const 基本火能量: EnergyCard = { id: '基本火能量', type: 'energy', name: '基本火能量', energyType: 'fire' };
export const 双重涡轮能量: EnergyCard = { id: '双重涡轮能量', type: 'energy', name: '双重涡轮能量', energyType: 'colorless' };
export const 喷射能量: EnergyCard = { id: '喷射能量', type: 'energy', name: '喷射能量', energyType: 'colorless' };
export const 馈赠能量: EnergyCard = { id: '馈赠能量', type: 'energy', name: '馈赠能量', energyType: 'colorless' };
export const 薄雾能量: EnergyCard = { id: '薄雾能量', type: 'energy', name: '薄雾能量', energyType: 'colorless' };
export const 遗赠能量: EnergyCard = { id: '遗赠能量', type: 'energy', name: '遗赠能量', energyType: 'colorless' };
export const V防守能量: EnergyCard = { id: 'V防守能量', type: 'energy', name: 'V防守能量', energyType: 'colorless' };


// ====== 沙奈朵ex卡组 Trainer/Energy Cards ======
export const 沙奈朵ex_反击捕捉器: TrainerCard = {
  id: '沙奈朵ex_反击捕捉器', type: 'trainer', name: '反击捕捉器', trainerType: 'item',
  description: '这张卡牌，只有在自己的剩余奖赏卡张数，比对手的剩余奖赏卡张数多时才可使用。选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_巢穴球: TrainerCard = {
  id: '沙奈朵ex_巢穴球', type: 'trainer', name: '巢穴球', trainerType: 'item',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_能量转移: TrainerCard = {
  id: '沙奈朵ex_能量转移', type: 'trainer', name: '能量转移', trainerType: 'item',
  description: '选择自己场上宝可梦身上附着的1个基本能量，转附于自己其他宝可梦身上。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_洗翠的沉重球: TrainerCard = {
  id: '沙奈朵ex_洗翠的沉重球', type: 'trainer', name: '洗翠的沉重球', trainerType: 'item',
  description: '查看自己所有反面朝上的奖赏卡。选择其中1张【基础】宝可梦，在给对手看过之后，与这张「洗翠的沉重球」互换，加入手牌。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_夜间担架: TrainerCard = {
  id: '沙奈朵ex_夜间担架', type: 'trainer', name: '夜间担架', trainerType: 'item',
  description: '选择自己弃牌区中的1张宝可梦或1张基本能量，在给对手看过之后，加入手牌。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_招式学习器_进化: TrainerCard = {
  id: '沙奈朵ex_招式学习器_进化', type: 'trainer', name: '招式学习器 进化', trainerType: 'tool',
  description: '身上放有这张卡牌的宝可梦，可以使用这张卡牌上的招式。放于宝可梦身上的这张卡牌，将在自己的回合结束时被放于弃牌区。【无】 进化选择自己最多2只备战宝可梦，从自己牌库中选择从该宝可梦进化而来的卡牌各1张，各放于其身上进行进化。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_招式学习器_退化: TrainerCard = {
  id: '沙奈朵ex_招式学习器_退化', type: 'trainer', name: '招式学习器 退化', trainerType: 'tool',
  description: '身上放有这张卡牌的宝可梦，可以使用这张卡牌上的招式。放于宝可梦身上的这张卡牌，将在自己的回合结束时被放于弃牌区。【无】 退化从对手所有已经进化的宝可梦身上，各移除1张「进化卡」使其退化。将被移除的卡牌，放回对手的手牌。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_高级球: TrainerCard = {
  id: '沙奈朵ex_高级球', type: 'trainer', name: '高级球', trainerType: 'item',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_博士的研究: TrainerCard = {
  id: '沙奈朵ex_博士的研究', type: 'trainer', name: '博士的研究', trainerType: 'supporter',
  description: '将自己的手牌全部放于弃牌区，从牌库上方抽取7张卡牌。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_奇树: TrainerCard = {
  id: '沙奈朵ex_奇树', type: 'trainer', name: '奇树', trainerType: 'supporter',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_派帕: TrainerCard = {
  id: '沙奈朵ex_派帕', type: 'trainer', name: '派帕', trainerType: 'supporter',
  description: '选择自己牌库中「物品」和「宝可梦道具」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_弗图博士的剧本: TrainerCard = {
  id: '沙奈朵ex_弗图博士的剧本', type: 'trainer', name: '弗图博士的剧本', trainerType: 'supporter',
  description: '选择自己场上的1只宝可梦，放回手牌。（除宝可梦以外的卡牌，全部放于弃牌区。）',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_深钵镇: TrainerCard = {
  id: '沙奈朵ex_深钵镇', type: 'trainer', name: '深钵镇', trainerType: 'stadium',
  description: '双方玩家，每次在自己的回合有1次机会，可选择自己牌库中的1张【基础】宝可梦（除「拥有规则的宝可梦」外），放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_厉害钓竿: TrainerCard = {
  id: '沙奈朵ex_厉害钓竿', type: 'trainer', name: '厉害钓竿', trainerType: 'item',
  description: '选择自己弃牌区中的宝可梦和基本能量合计最多3张，在给对手看过之后，放回牌库并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_大地容器: TrainerCard = {
  id: '沙奈朵ex_大地容器', type: 'trainer', name: '大地容器', trainerType: 'item',
  description: '这张卡牌，只有将自己的1张手牌放于弃牌区后才可使用。选择自己牌库中最多2张基本能量，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_秘密箱: TrainerCard = {
  id: '沙奈朵ex_秘密箱', type: 'trainer', name: '秘密箱', trainerType: 'item',
  description: '这张卡牌，只有将自己的3张手牌放于弃牌区后才可使用。选择自己牌库中「物品」「宝可梦道具」「支援者」「竞技场」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_友好宝芬: TrainerCard = {
  id: '沙奈朵ex_友好宝芬', type: 'trainer', name: '友好宝芬', trainerType: 'item',
  description: '选择自己牌库中，最多2张HP在「70」及以下的【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 沙奈朵ex_基本超能量: EnergyCard = {
  id: '沙奈朵ex_基本超能量', type: 'energy', name: '基本超能量', energyType: 'psychic',
};
export const 沙奈朵ex_基本恶能量: EnergyCard = {
  id: '沙奈朵ex_基本恶能量', type: 'energy', name: '基本恶能量', energyType: 'dark',
};


export const 诡角鹿V: PokemonCard = {
  id: '诡角鹿V', type: 'pokemon', name: '诡角鹿V', hp: 220,
  energyType: 'colorless', weakness: 'fire', stage: 'basic', retreatCost: 2,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['诡角鹿V'],
  ability: { name: '拓荒之路', description: '在自己的回合，当这只宝可梦从备战区被放入战斗场时，可使用1次。选择任意数量的附着于自己场上宝可梦身上的能量，转附于这只宝可梦身上。' },
  attacks: [
    { name: '屏障猛攻', cost: [{type:"colorless",amount:3}], damage: 40, effect: '造成这只宝可梦身上附有的能量数量×40点伤害。' }
  ],
};

export const 小磁怪: PokemonCard = {
  id: '小磁怪', type: 'pokemon', name: '小磁怪', hp: 50,
  energyType: 'electric', weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['小磁怪'],
  attacks: [
    { name: '磁力充能', cost: [{type:"colorless",amount:1}], damage: 0, effect: '选择自己弃牌区中最多2张「基本【4】能量」，附着于1只备战宝可梦身上。' },
    { name: '高速球', cost: [{type:"electric",amount:1},{type:"colorless",amount:1}], damage: 20, effect: '造成20点伤害' }
  ],
};

export const 三合一磁怪: PokemonCard = {
  id: '三合一磁怪', type: 'pokemon', name: '三合一磁怪', hp: 100,
  energyType: 'electric', weakness: 'fire', stage: 'stage1', evolvesFrom: '小磁怪', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['三合一磁怪'],
  ability: { name: '过量放电', description: '在自己的回合可以使用1次，如果使用了，则令这只宝可梦【昏厥】。选择自己弃牌区中最多3张基本能量，以任意方式附着于自己的【雷】宝可梦身上。' },
  attacks: [
    { name: '雷电球', cost: [{type:"electric",amount:1},{type:"colorless",amount:1}], damage: 40, effect: '造成40点伤害' }
  ],
};

export const 沉重接力棒: TrainerCard = {
  id: '沉重接力棒', type: 'trainer', name: '沉重接力棒',
  description: '身上放有这张卡牌的【撤退】所需能量为4个的宝可梦，在战斗场上受到对手宝可梦的招式的伤害而【昏厥】时，选择那只宝可梦身上附着的最多3张基本能量，以任意方式转附于自己的备战宝可梦身上。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 夜间学院: TrainerCard = {
  id: '夜间学院', type: 'trainer', name: '夜间学院',
  description: '双方玩家，每次在自己的回合有1次机会，可选择自己的1张手牌，放回牌库上方。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 裁判: TrainerCard = {
  id: '裁判', type: 'trainer', name: '裁判',
  description: '双方玩家，各将所有手牌放回牌库并重洗牌库。然后，各从牌库上方抽取4张卡牌。',
  trainerType: 'supporter',
  effectFn: (state, side) => {
    const s = { ...state };
    const oppSide = side === 'player' ? 'opponent' : 'player';
    const self = { ...s[side] };
    const opp = { ...s[oppSide] };
    self.deck = _shuffle([...self.deck, ...self.hand]);
    self.hand = [];
    opp.deck = _shuffle([...opp.deck, ...opp.hand]);
    opp.hand = [];
    for (let i = 0; i < 4 && self.deck.length > 0; i++) self.hand.push(self.deck.shift()!);
    for (let i = 0; i < 4 && opp.deck.length > 0; i++) opp.hand.push(opp.deck.shift()!);
    if (side === 'player') { s.player = self; s.opponent = opp; }
    else { s.opponent = self; s.player = opp; }
    return s;
  },
};

export const 强夺机械臂: TrainerCard = {
  id: '强夺机械臂', type: 'trainer', name: '强夺机械臂',
  description: '查看对手的手牌，选择其中1张宝可梦，放回对手的牌库下方。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 梦幻VMAX: PokemonCard = {
  id: '梦幻VMAX', type: 'pokemon', name: '梦幻VMAX', hp: 310,
  energyType: 'psychic', weakness: 'dark', resistance: 'fire', stage: 'basic', evolvesFrom: '梦幻V', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['梦幻VMAX'],
  attacks: [
    { name: '交错汇流', cost: [{type:"colorless",amount:2}], damage: 0, effect: '选择自己备战区的「汇流」宝可梦所拥有的1个招式，作为这个招式使用。' },
    { name: '极巨奇迹', cost: [{type:"psychic",amount:2}], damage: 130, effect: '这个招式的伤害，不计算对手的战斗宝可梦身上所附加的效果。' }
  ],
};

export const 赛宝利: TrainerCard = {
  id: '赛宝利', type: 'trainer', name: '赛宝利',
  description: '从自己的牌库上方抽取3张卡牌。然后，对手将对手自己的备战宝可梦放于弃牌区，直到其数量变为3只为止。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 讲究腰带: TrainerCard = {
  id: '讲究腰带', type: 'trainer', name: '讲究腰带',
  description: '身上放有这张卡牌的宝可梦所使用的招式，给对手战斗场上的「宝可梦V」造成的伤害「+30」。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 对战会员通行证: TrainerCard = {
  id: '对战会员通行证', type: 'trainer', name: '对战会员通行证',
  description: '这张卡牌，只能在自己最初的回合使用。  选择自己牌库中最多2张【基础】宝可梦，放于备战区。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const self = { ...s[side] };
    const deck = [...self.deck];
    const bench = [...self.bench];
    let placed = 0;
    for (let i = 0; i < deck.length && placed < 2; i++) {
      if (bench.length >= MAX_BENCH) break;
      const c = deck[i];
      if (c.type === 'pokemon' && (c as PokemonCard).stage === 'basic') {
        bench.push({ card: c as PokemonCard, currentHp: (c as PokemonCard).hp, attachedEnergy: [], damageCounters: 0 });
        deck.splice(i, 1);
        i--;
        placed++;
      }
    }
    self.deck = _shuffle(deck);
    self.bench = bench;
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 通顶雪道: TrainerCard = {
  id: '通顶雪道', type: 'trainer', name: '通顶雪道',
  description: '将双方场上「拥有规则的宝可梦」的特性，全部消除。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 梦幻V: PokemonCard = {
  id: '梦幻V', type: 'pokemon', name: '梦幻V', hp: 180,
  energyType: 'psychic', weakness: 'dark', resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['梦幻V'],
  attacks: [
    { name: '能量混合', cost: [{type:"psychic",amount:1}], damage: 0, effect: '选择自己牌库中的1张能量，附着于自己的「汇流」宝可梦身上。并重洗牌库。' },
    { name: '精神跳跃', cost: [{type:"psychic",amount:1},{type:"colorless",amount:1}], damage: 70, effect: '若希望，可将这只宝可梦，以及放于其身上的所有卡牌，放回自己的牌库并重洗牌库。' }
  ],
};

export const 盖诺赛克特V: PokemonCard = {
  id: '盖诺赛克特V', type: 'pokemon', name: '盖诺赛克特V', hp: 190,
  energyType: 'steel', weakness: 'fighting', resistance: 'grass', stage: 'basic', retreatCost: 2,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['盖诺赛克特V'],
  ability: { name: '汇流系统', description: '在自己的回合可以使用1次。从自己的牌库上方抽取卡牌，直到自己的手牌张数与自己场上的「汇流」宝可梦的数量相同为止。' },
  attacks: [
    { name: '高科技光炮', cost: [{type:"steel",amount:2},{type:"colorless",amount:1}], damage: 210, effect: '在下一个自己的回合，这只宝可梦无法使用招式。' }
  ],
};

export const 灾祸箱: TrainerCard = {
  id: '灾祸箱', type: 'trainer', name: '灾祸箱',
  description: '身上放有这张卡牌的「宝可梦V」在HP为全满的状态下，受到对手宝可梦的招式的伤害而【昏厥】时，给使用了招式的宝可梦身上放置8个伤害指示物。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 飞羽球: TrainerCard = {
  id: '飞羽球', type: 'trainer', name: '飞羽球',
  description: '选择自己牌库中的1张没有【撤退】所需能量的宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 离洞绳: TrainerCard = {
  id: '离洞绳', type: 'trainer', name: '离洞绳',
  description: '双方玩家，各将自己的战斗宝可梦与备战宝可梦互换。（互换由对手开始执行。备战区没有宝可梦的玩家不用执行互换。）',
  trainerType: 'item',
  effectFn: (state, side) => {
    const s = { ...state };
    const opp = side === 'player' ? { ...s.opponent } : { ...s.player };
    if (opp.active && opp.bench.length > 0) {
      const bench = [...opp.bench];
      const oldActive = opp.active;
      opp.active = bench.shift()!;
      bench.push(oldActive);
      opp.bench = bench;
    }
    if (side === 'player') s.opponent = opp; else s.player = opp;
    const self = { ...s[side] };
    if (self.active && self.bench.length > 0) {
      const bench = [...self.bench];
      const oldActive = self.active;
      self.active = bench.shift()!;
      bench.push(oldActive);
      self.bench = bench;
    }
    if (side === 'player') s.player = self; else s.opponent = self;
    return s;
  },
};

export const 强力糖锭: TrainerCard = {
  id: '强力糖锭', type: 'trainer', name: '强力糖锭',
  description: '在这个回合，自己的「汇流」宝可梦所使用的招式，给对手战斗宝可梦造成的伤害「+30」。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 机器鹕: TrainerCard = {
  id: '机器鹕', type: 'trainer', name: '机器鹕',
  description: '这张卡牌，只有将自己手牌中的1张物品放于弃牌区后才可使用。  抛掷1次硬币如果为正面，则选择自己牌库中任意1张卡牌，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_捩木: TrainerCard = {
  id: '喷火龙ex_捩木', type: 'trainer', name: '捩木',
  description: '选择自己弃牌区中的1张【基础】宝可梦，与自己场上的1只【基础】宝可梦互换（继承所有放于其身上的卡牌、伤害指示物、特殊状态、效果等等）。将被互换的宝可梦放于弃牌区。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_反击捕捉器: TrainerCard = {
  id: '喷火龙ex_反击捕捉器', type: 'trainer', name: '反击捕捉器',
  description: '这张卡牌，只有在自己的剩余奖赏卡张数，比对手的剩余奖赏卡张数多时才可使用。  选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_巢穴球: TrainerCard = {
  id: '喷火龙ex_巢穴球', type: 'trainer', name: '巢穴球',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_基本火能量: EnergyCard = { id: '喷火龙ex_基本火能量', type: 'energy', name: '基本火能量', energyType: 'fire' };

export const 喷火龙ex_黑夜魔灵: PokemonCard = {
  id: '喷火龙ex_黑夜魔灵', type: 'pokemon', name: '黑夜魔灵', hp: 160,
  energyType: 'psychic', weakness: 'dark', resistance: 'fire', stage: 'stage2', evolvesFrom: '彷徨夜灵', retreatCost: 3,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_黑夜魔灵'],
  ability: { name: '咒怨炸弹', description: '在自己的回合可以使用1次，如果使用了，则令这只宝可梦【昏厥】。给对手的1只宝可梦身上，放置13个伤害指示物。' },
  attacks: [
    { name: '影子束缚', cost: [{type:"psychic",amount:2},{type:"colorless",amount:1}], damage: 150, effect: '在下一个对手的回合，受到这个招式影响的宝可梦，无法撤退。' }
  ],
};

export const 喷火龙ex_夜间担架: TrainerCard = {
  id: '喷火龙ex_夜间担架', type: 'trainer', name: '夜间担架',
  description: '选择自己弃牌区中的1张宝可梦或1张基本能量，在给对手看过之后，加入手牌。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_阻碍之塔: TrainerCard = {
  id: '喷火龙ex_阻碍之塔', type: 'trainer', name: '阻碍之塔',
  description: '双方所有宝可梦身上放有的「宝可梦道具」的效果，全部消除。',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_霓虹鱼V: PokemonCard = {
  id: '喷火龙ex_霓虹鱼V', type: 'pokemon', name: '霓虹鱼V', hp: 170,
  energyType: 'water', weakness: 'electric', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['喷火龙ex_霓虹鱼V'],
  ability: { name: '夜光信号', description: '在自己的回合，当将这张卡牌从手牌使出放于备战区时，可使用1次。选择自己牌库中的1张支援者，在给对手看过之后，加入手牌。并重洗牌库。' },
  attacks: [
    { name: '水流回转', cost: [{type:"water",amount:1},{type:"colorless",amount:2}], damage: 120, effect: '将这只宝可梦，以及放于其身上的所有卡牌，放回自己的牌库并重洗牌库。' }
  ],
};

export const 喷火龙ex_派帕: TrainerCard = {
  id: '喷火龙ex_派帕', type: 'trainer', name: '派帕',
  description: '选择自己牌库中「物品」和「宝可梦道具」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_波波: PokemonCard = {
  id: '喷火龙ex_波波', type: 'pokemon', name: '波波', hp: 60,
  energyType: 'colorless', weakness: 'electric', resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_波波'],
  attacks: [
    { name: '起风', cost: [{type:"colorless",amount:1}], damage: 20, effect: '造成20点伤害' }
  ],
};

export const 喷火龙ex_弗图博士的剧本: TrainerCard = {
  id: '喷火龙ex_弗图博士的剧本', type: 'trainer', name: '弗图博士的剧本',
  description: '选择自己场上的1只宝可梦，放回手牌。（除宝可梦以外的卡牌，全部放于弃牌区。）',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_喷火龙ex: PokemonCard = {
  id: '喷火龙ex_喷火龙ex', type: 'pokemon', name: '喷火龙ex', hp: 330,
  energyType: 'dark', weakness: 'grass', stage: 'stage2', evolvesFrom: '火恐龙', retreatCost: 2,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['喷火龙ex_喷火龙ex'],
  isEx: true,
  ability: { name: '烈炎支配', description: '在自己的回合，当将这张卡牌从手牌使出并进行进化时，可使用1次。选择自己牌库中最多3张「基本【火】能量」，以任意方式附着于自己的宝可梦身上。并重洗牌库。' },
  attacks: [
    { name: '燃烧黑暗', cost: [{type:"fire",amount:2}], damage: 180, effect: '追加造成对手已经获得的奖赏卡张数×30伤害。' }
  ],
};

export const 喷火龙ex_小火龙: PokemonCard = {
  id: '喷火龙ex_小火龙', type: 'pokemon', name: '小火龙', hp: 70,
  energyType: 'fire', weakness: 'water', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_小火龙'],
  attacks: [
    { name: '烧光', cost: [{type:"fire",amount:1}], damage: 0, effect: '将场上的竞技场放于弃牌区。' },
    { name: '吐火', cost: [{type:"fire",amount:2}], damage: 30, effect: '造成30点伤害' }
  ],
};

export const 喷火龙ex_火恐龙: PokemonCard = {
  id: '喷火龙ex_火恐龙', type: 'pokemon', name: '火恐龙', hp: 90,
  energyType: 'fire', weakness: 'water', stage: 'stage1', evolvesFrom: '小火龙', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_火恐龙'],
  ability: { name: '闪焰之幕', description: '这只宝可梦，不受到对手宝可梦所使用招式的效果影响。' },
  attacks: [
    { name: '烈焰', cost: [{type:"fire",amount:2}], damage: 50, effect: '造成50点伤害' }
  ],
};

export const 喷火龙ex_大比鸟ex: PokemonCard = {
  id: '喷火龙ex_大比鸟ex', type: 'pokemon', name: '大比鸟ex', hp: 280,
  energyType: 'colorless', weakness: 'electric', resistance: 'fire', stage: 'stage2', evolvesFrom: '比比鸟', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['喷火龙ex_大比鸟ex'],
  isEx: true,
  ability: { name: '音速搜索', description: '在自己的回合可以使用1次。选择自己牌库中任意1张卡牌，加入手牌。并重洗牌库。在这个回合，如果已经使用了其他的「音速搜索」的话，则无法使用这个特性。' },
  attacks: [
    { name: '狂风呼啸', cost: [{type:"colorless",amount:2}], damage: 120, effect: '若希望，可将场上的竞技场放于弃牌区。' }
  ],
};

export const 喷火龙ex_老大的指令: TrainerCard = {
  id: '喷火龙ex_老大的指令', type: 'trainer', name: '老大的指令',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_洛托姆V: PokemonCard = {
  id: '喷火龙ex_洛托姆V', type: 'pokemon', name: '洛托姆V', hp: 190,
  energyType: 'electric', weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['喷火龙ex_洛托姆V'],
  ability: { name: '快速充电', description: '在自己的回合可以使用1次，如果使用了，则自己的回合结束。从自己牌库上方抽取3张卡牌。' },
  attacks: [
    { name: '废品短路', cost: [{type:"electric",amount:2}], damage: 40, effect: '将自己弃牌区中任意数量的「宝可梦道具」放于放逐区，追加造成其张数×40点伤害。' }
  ],
};

export const 喷火龙ex_光辉喷火龙: PokemonCard = {
  id: '喷火龙ex_光辉喷火龙', type: 'pokemon', name: '光辉喷火龙', hp: 160,
  energyType: 'fire', weakness: 'water', stage: 'basic', retreatCost: 3,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_光辉喷火龙'],
  ability: { name: '振奋之心', description: '这只宝可梦使用招式所需能量会减少与对手已经获得的奖赏卡张数相同数量的【无】能量。' },
  attacks: [
    { name: '炎爆', cost: [{type:"fire",amount:1},{type:"colorless",amount:4}], damage: 250, effect: '在下一个自己的回合，这只宝可梦无法使用「炎爆」。' }
  ],
};

export const 喷火龙ex_森林封印石: TrainerCard = {
  id: '喷火龙ex_森林封印石', type: 'trainer', name: '森林封印石',
  description: '身上放有这张卡牌的「宝可梦V」，可以使用这个【VSTAR】力量。   [特性] 星耀炼金术 在自己的回合可以使用。选择自己牌库中任意1张卡牌，加入手牌。并重洗牌库。[对战中，己方的【VSTAR】力量只能使用1次。]',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_高级球: TrainerCard = {
  id: '喷火龙ex_高级球', type: 'trainer', name: '高级球',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。  选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_朋友手册: TrainerCard = {
  id: '喷火龙ex_朋友手册', type: 'trainer', name: '朋友手册',
  description: '选择自己弃牌区中最多2张支援者，在给对手看过之后，放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_吉雉鸡ex: PokemonCard = {
  id: '喷火龙ex_吉雉鸡ex', type: 'pokemon', name: '吉雉鸡ex', hp: 210,
  energyType: 'dark', weakness: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 2, imageColor: '#808080', cardImage: cardImages['喷火龙ex_吉雉鸡ex'],
  isEx: true,
  ability: { name: '化危为吉', description: '在上一个对手的回合，如果自己的宝可梦【昏厥】的话，则在自己的回合可以使用1次。从自己牌库上方抽取3张卡牌。在这个回合，如果已经使用了其他的「化危为吉」的话，则无法使用这个特性。' },
  attacks: [
    { name: '残忍箭矢', cost: [{type:"colorless",amount:3}], damage: 100, effect: '选择对手的1只宝可梦造成100伤害（狙击，不计弱点抗性）' }
  ],
};

export const 喷火龙ex_彷徨夜灵: PokemonCard = {
  id: '喷火龙ex_彷徨夜灵', type: 'pokemon', name: '彷徨夜灵', hp: 90,
  energyType: 'psychic', weakness: 'dark', resistance: 'fire', stage: 'stage1', evolvesFrom: '夜巡灵', retreatCost: 2,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_彷徨夜灵'],
  ability: { name: '咒怨炸弹', description: '在自己的回合可以使用1次，如果使用了，则令这只宝可梦【昏厥】。给对手的1只宝可梦身上，放置5个伤害指示物。' },
  attacks: [
    { name: '磷火', cost: [{type:"psychic",amount:2}], damage: 50, effect: '造成50点伤害' }
  ],
};

export const 喷火龙ex_博士的研究: TrainerCard = {
  id: '喷火龙ex_博士的研究', type: 'trainer', name: '博士的研究',
  description: '将自己的手牌全部放于弃牌区，从牌库上方抽取7张卡牌。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_奇树: TrainerCard = {
  id: '喷火龙ex_奇树', type: 'trainer', name: '奇树',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  trainerType: 'supporter',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_厉害钓竿: TrainerCard = {
  id: '喷火龙ex_厉害钓竿', type: 'trainer', name: '厉害钓竿',
  description: '选择自己弃牌区中的宝可梦和基本能量合计最多3张，在给对手看过之后，放回牌库并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_夜巡灵: PokemonCard = {
  id: '喷火龙ex_夜巡灵', type: 'pokemon', name: '夜巡灵', hp: 60,
  energyType: 'psychic', weakness: 'dark', resistance: 'fire', stage: 'basic', retreatCost: 1,
  prizeValue: 1, imageColor: '#808080', cardImage: cardImages['喷火龙ex_夜巡灵'],
  attacks: [
    { name: '渡魂', cost: [{type:"psychic",amount:1}], damage: 0, effect: '选择自己弃牌区中最多3张「夜巡灵」，放于备战区。' },
    { name: '喃喃自语', cost: [{type:"psychic",amount:2}], damage: 30, effect: '造成30点伤害' }
  ],
};

export const 喷火龙ex_神奇糖果: TrainerCard = {
  id: '喷火龙ex_神奇糖果', type: 'trainer', name: '神奇糖果',
  description: '选择自己手牌中的1张【2阶进化】宝可梦，放于自己场上能够进化成该宝可梦的【基础】宝可梦身上，跳过【1阶进化】进行进化。',
  trainerType: 'item',
  effectFn: (state, side) => rareCandyEvolve(state, side),
};

export const 喷火龙ex_不服输头带: TrainerCard = {
  id: '喷火龙ex_不服输头带', type: 'trainer', name: '不服输头带',
  description: '如果自己的剩余奖赏卡张数，比对手的剩余奖赏卡张数多的话，则身上放有这张卡牌的宝可梦所使用的招式，给对手的战斗宝可梦造成的伤害「+30」。',
  trainerType: 'tool',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_秘密箱: TrainerCard = {
  id: '喷火龙ex_秘密箱', type: 'trainer', name: '秘密箱',
  description: '这张卡牌，只有将自己的3张手牌放于弃牌区后才可使用。   选择自己牌库中「物品」「宝可梦道具」「支援者」「竞技场」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_友好宝芬: TrainerCard = {
  id: '喷火龙ex_友好宝芬', type: 'trainer', name: '友好宝芬',
  description: '选择自己牌库中，最多2张HP在「70」及以下的【基础】宝可梦，放于备战区。并重洗牌库。',
  trainerType: 'item',
  effectFn: (state, _side) => state,
};

export const 喷火龙ex_薄雾能量: EnergyCard = { id: '喷火龙ex_薄雾能量', type: 'energy', name: '薄雾能量', energyType: 'colorless' };

export const 喷火龙ex_崩塌的竞技场: TrainerCard = {
  id: '喷火龙ex_崩塌的竞技场', type: 'trainer', name: '崩塌的竞技场',
  description: '双方玩家可以放于备战区的宝可梦数量，变为4只。［关于变更备战宝可梦的数量的效果，优先执行数量更少的效果。］  （当这张卡牌被放于场上时，备战区有5只以上宝可梦（包含5只）的玩家，将宝可梦放于弃牌区直到备战区宝可梦变为4只为止。放于弃牌区的动作由这张卡牌的持有者开始执行。）',
  trainerType: 'stadium',
  effectFn: (state, _side) => state,
};

// ====== 密勒顿ex卡组 (481103) ======
export const 密勒顿ex_密勒顿ex: PokemonCard = {
  id: '密勒顿ex_密勒顿ex', type: 'pokemon', name: '密勒顿ex',
  hp: 220, energyType: 'electric', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_密勒顿ex'],
  ability: { name: '串联装置', description: '在自己的回合可以使用1次。选择自己牌库中最多2张【雷】属性的【基础】宝可梦，放于备战区。并重洗牌库。' },
  attacks: [
    { name: '光子引爆', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 220, effect: '在下一个自己的回合，这只宝可梦无法使用招式。' }
  ],
};
export const 密勒顿ex_梦幻ex: PokemonCard = {
  id: '密勒顿ex_梦幻ex', type: 'pokemon', name: '梦幻ex',
  hp: 180, energyType: 'psychic', weakness: 'dark', resistance: 'fighting',
  retreatCost: 0, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_梦幻ex'],
  ability: { name: '再起动', description: '在自己的回合可以使用1次。从牌库上方抽取卡牌，直到自己的手牌变为3张为止。' },
  attacks: [
    { name: '基因侵入', cost: [{ type: 'colorless', amount: 3 }], damage: 0, effect: '选择对手战斗宝可梦所拥有的1个招式，作为这个招式使用。' }
  ],
};
export const 密勒顿ex_怒鹦哥ex: PokemonCard = {
  id: '密勒顿ex_怒鹦哥ex', type: 'pokemon', name: '怒鹦哥ex',
  hp: 160, energyType: 'colorless', weakness: 'electric', resistance: 'fighting',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_怒鹦哥ex'],
  ability: { name: '英武重抽', description: '只有在最初的自己的回合可以使用1次。将自己的手牌全部放于弃牌区，从牌库上方抽取6张卡牌。' },
  attacks: [
    { name: '鼓足干劲', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '选择自己弃牌区中最多2张基本能量，附着于1只备战宝可梦身上。' }
  ],
};
export const 密勒顿ex_雷公V: PokemonCard = {
  id: '密勒顿ex_雷公V', type: 'pokemon', name: '雷公V',
  hp: 200, energyType: 'electric', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  prizeValue: 2,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_雷公V'],
  ability: { name: '瞬步', description: '如果这只宝可梦在战斗场上的话，则在自己的回合可以使用1次。从自己的牌库上方抽取1张卡牌。' },
  attacks: [
    { name: '雷电回旋曲', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 20, effect: '追加造成双方备战宝可梦数量×20点伤害。' }
  ],
};
export const 密勒顿ex_雷丘V: PokemonCard = {
  id: '密勒顿ex_雷丘V', type: 'pokemon', name: '雷丘V',
  hp: 200, energyType: 'electric', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  prizeValue: 2,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_雷丘V'],
  attacks: [
    { name: '快速充能', cost: [{ type: 'electric', amount: 1 }], damage: 0, effect: '选择自己牌库中的1张【雷】能量，附着于这只宝可梦身上。并重洗牌库。' },
    { name: '强劲电光', cost: [{ type: 'electric', amount: 2 }], damage: 60, effect: '将附着于自己场上宝可梦身上任意数量的【雷】能量放于弃牌区，造成其张数×60点伤害。' }
  ],
};
export const 密勒顿ex_卡璞_鸣鸣ex: PokemonCard = {
  id: '密勒顿ex_卡璞_鸣鸣ex', type: 'pokemon', name: '卡璞・鸣鸣ex',
  hp: 210, energyType: 'electric', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_卡璞・鸣鸣ex'],
  attacks: [
    { name: '复仇冲击', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 30, effect: '在上一个对手的回合，如果因为招式的伤害，而导致自己的宝可梦【昏厥】的话，则追加造成90伤害，令对手的战斗宝可梦陷入【麻痹】状态。' },
    { name: '激电流', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 180, effect: '选择这只宝可梦身上附着的1个能量，放于弃牌区。' }
  ],
};
export const 密勒顿ex_捷拉奥拉: PokemonCard = {
  id: '密勒顿ex_捷拉奥拉', type: 'pokemon', name: '捷拉奥拉',
  hp: 110, energyType: 'electric', weakness: 'fighting',
  retreatCost: 0, stage: 'basic',
  prizeValue: 1,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_捷拉奥拉'],
  attacks: [
    { name: '战斗利爪', cost: [{ type: 'electric', amount: 1 }], damage: 30, effect: '如果对手的战斗宝可梦为进化宝可梦的话，则追加造成30点伤害。' },
    { name: '音速伏特', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 80 }
  ],
};
export const 密勒顿ex_花岩怪: PokemonCard = {
  id: '密勒顿ex_花岩怪', type: 'pokemon', name: '花岩怪',
  hp: 60, energyType: 'psychic', weakness: 'dark', resistance: 'fighting',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_花岩怪'],
  ability: { name: '漆黑灾祸', description: '只要这只宝可梦在场上，双方场上【基础】宝可梦的「宝可梦【V】」的特性，全部消除。' },
  attacks: [
    { name: '瞬间消失', cost: [{ type: 'colorless', amount: 1 }], damage: 10, effect: '将这只宝可梦，以及放于其身上的所有卡牌，放回手牌。' }
  ],
};
export const 密勒顿ex_咩利羊: PokemonCard = {
  id: '密勒顿ex_咩利羊', type: 'pokemon', name: '咩利羊',
  hp: 60, energyType: 'electric', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_咩利羊'],
  attacks: [
    { name: '后踢', cost: [{ type: 'colorless', amount: 1 }], damage: 10 },
    { name: '电球', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 30 }
  ],
};
export const 密勒顿ex_茸茸羊: PokemonCard = {
  id: '密勒顿ex_茸茸羊', type: 'pokemon', name: '茸茸羊',
  hp: 90, energyType: 'electric', weakness: 'fighting',
  retreatCost: 2, stage: 'stage1', evolvesFrom: '咩利羊',
  prizeValue: 1,
  imageColor: '#6040D0', cardImage: cardImages['密勒顿ex_茸茸羊'],
  ability: { name: '电气发电机', description: '在自己的回合可以使用1次。选择自己弃牌区中的1张【雷】能量，附着于备战宝可梦身上。' },
  attacks: [
    { name: '电球', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 50 }
  ],
};
export const 密勒顿ex_基本雷能量: EnergyCard = {
  id: '密勒顿ex_基本雷能量', type: 'energy', name: '基本雷能量', energyType: 'electric',
};
export const 密勒顿ex_电气发生器: TrainerCard = {
  id: '密勒顿ex_电气发生器', type: 'trainer', name: '电气发生器', trainerType: 'item',
  description: '查看自己牌库上方5张卡牌，选择其中最多2张「基本【雷】能量」，以任意方式附着于备战区的【雷】宝可梦身上。将剩余的卡牌放回牌库并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_博士的研究: TrainerCard = {
  id: '密勒顿ex_博士的研究', type: 'trainer', name: '博士的研究', trainerType: 'supporter',
  description: '将自己的手牌全部放于弃牌区，从牌库上方抽取7张卡牌。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_老大的指令: TrainerCard = {
  id: '密勒顿ex_老大的指令', type: 'trainer', name: '老大的指令', trainerType: 'supporter',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_通顶雪道: TrainerCard = {
  id: '密勒顿ex_通顶雪道', type: 'trainer', name: '通顶雪道', trainerType: 'stadium',
  description: '将双方场上「拥有规则的宝可梦」的特性，全部消除。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_高级球: TrainerCard = {
  id: '密勒顿ex_高级球', type: 'trainer', name: '高级球', trainerType: 'item',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_巢穴球: TrainerCard = {
  id: '密勒顿ex_巢穴球', type: 'trainer', name: '巢穴球', trainerType: 'item',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_派帕: TrainerCard = {
  id: '密勒顿ex_派帕', type: 'trainer', name: '派帕', trainerType: 'supporter',
  description: '选择自己牌库中「物品」和「宝可梦道具」各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_奇树: TrainerCard = {
  id: '密勒顿ex_奇树', type: 'trainer', name: '奇树', trainerType: 'supporter',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_裁判: TrainerCard = {
  id: '密勒顿ex_裁判', type: 'trainer', name: '裁判', trainerType: 'supporter',
  description: '双方玩家，各将所有手牌放回牌库并重洗牌库。然后，各从牌库上方抽取4张卡牌。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_勇气护符: TrainerCard = {
  id: '密勒顿ex_勇气护符', type: 'trainer', name: '勇气护符', trainerType: 'tool',
  description: '身上放有这张卡牌的【基础】宝可梦的最大HP「+50」。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_森林封印石: TrainerCard = {
  id: '密勒顿ex_森林封印石', type: 'trainer', name: '森林封印石', trainerType: 'tool',
  description: '身上放有这张卡牌的「宝可梦V」，可以使用这个【VSTAR】力量。[特性] 星耀炼金术在自己的回合可以使用。选择自己牌库中任意1张卡牌，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_交替推车: TrainerCard = {
  id: '密勒顿ex_交替推车', type: 'trainer', name: '交替推车', trainerType: 'item',
  description: '将自己战斗场上的【基础】宝可梦与备战宝可梦互换。然后，回复被换入备战区的宝可梦「30」点HP。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_离洞绳: TrainerCard = {
  id: '密勒顿ex_离洞绳', type: 'trainer', name: '离洞绳', trainerType: 'item',
  description: '双方玩家，各将自己的战斗宝可梦与备战宝可梦互换。（互换由对手开始执行。备战区没有宝可梦的玩家不用执行互换。）',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_放逐吸尘器: TrainerCard = {
  id: '密勒顿ex_放逐吸尘器', type: 'trainer', name: '放逐吸尘器', trainerType: 'item',
  description: '这张卡牌，只有将自己的1张手牌，放于放逐区后才可使用。选择放于双方场上宝可梦身上的「宝可梦道具」以及场上的「竞技场」中的1张，放于放逐区。',
  effectFn: (state, _side) => state,
};
export const 密勒顿ex_崩塌的竞技场: TrainerCard = {
  id: '密勒顿ex_崩塌的竞技场', type: 'trainer', name: '崩塌的竞技场', trainerType: 'stadium',
  description: '双方玩家可以放于备战区的宝可梦数量，变为4只。',
  effectFn: (state, _side) => state,
};

// ====== 古剑豹卡组 (506325) ======
export const 古剑豹_古剑豹ex: PokemonCard = {
  id: '古剑豹_古剑豹ex', type: 'pokemon', name: '古剑豹ex',
  hp: 220, energyType: 'water', weakness: 'steel',
  retreatCost: 2, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_古剑豹ex'],
  ability: { name: '战栗冷气', description: '如果这只宝可梦在战斗场上的话，则在自己的回合可以使用1次。选择自己牌库中最多2张「基本【水】能量」，在给对手看过之后，加入手牌。并重洗牌库。' },
  attacks: [
    { name: '冰雹利刃', cost: [{ type: 'water', amount: 2 }], damage: 60, effect: '将自己场上宝可梦身上附着的任意数量的【水】能量放于弃牌区，造成其张数×60伤害。' }
  ],
};
export const 古剑豹_凉脊龙: PokemonCard = {
  id: '古剑豹_凉脊龙', type: 'pokemon', name: '凉脊龙',
  hp: 60, energyType: 'water', weakness: 'steel',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_凉脊龙'],
  attacks: [
    { name: '撞击', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 1 }], damage: 30 }
  ],
};
export const 古剑豹_戟脊龙: PokemonCard = {
  id: '古剑豹_戟脊龙', type: 'pokemon', name: '戟脊龙',
  hp: 160, energyType: 'water', weakness: 'steel',
  retreatCost: 2, stage: 'stage2', evolvesFrom: '冻脊龙',
  prizeValue: 1,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_戟脊龙'],
  ability: { name: '极低温', description: '在自己的回合可以使用任意次。选择自己手牌中的1张「基本【水】能量」，附着于自己的宝可梦身上。' },
  attacks: [
    { name: '爆破之尾', cost: [{ type: 'water', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 130 }
  ],
};
export const 古剑豹_光辉甲贺忍蛙: PokemonCard = {
  id: '古剑豹_光辉甲贺忍蛙', type: 'pokemon', name: '光辉甲贺忍蛙',
  hp: 130, energyType: 'water', weakness: 'electric',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_光辉甲贺忍蛙'],
  ability: { name: '隐藏牌', description: '在自己的回合，如果将自己手牌中的1张能量放于弃牌区的话，则可使用1次。从自己牌库上方抽取2张卡牌。' },
  attacks: [
    { name: '月光手里剑', cost: [{ type: 'water', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 0, effect: '将附着于这只宝可梦身上的2个能量放于弃牌区，给对手的2只宝可梦，各造成90点伤害。' }
  ],
};
export const 古剑豹_霓虹鱼V: PokemonCard = {
  id: '古剑豹_霓虹鱼V', type: 'pokemon', name: '霓虹鱼V',
  hp: 170, energyType: 'water', weakness: 'electric',
  retreatCost: 1, stage: 'basic',
  prizeValue: 2,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_霓虹鱼V'],
  ability: { name: '夜光信号', description: '在自己的回合，当将这张卡牌从手牌使出放于备战区时，可使用1次。选择自己牌库中的1张支援者，在给对手看过之后，加入手牌。并重洗牌库。' },
  attacks: [
    { name: '水流回转', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 120, effect: '将这只宝可梦，以及放于其身上的所有卡牌，放回自己的牌库并重洗牌库。' }
  ],
};
export const 古剑豹_起源帕路奇亚V: PokemonCard = {
  id: '古剑豹_起源帕路奇亚V', type: 'pokemon', name: '起源帕路奇亚V',
  hp: 220, energyType: 'water', weakness: 'electric',
  retreatCost: 2, stage: 'basic',
  prizeValue: 2,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_起源帕路奇亚V'],
  attacks: [
    { name: '领域支配', cost: [{ type: 'water', amount: 1 }], damage: 0, effect: '选择自己牌库中的1张竞技场，在给对手看过之后，加入手牌。并重洗牌库。' },
    { name: '水炮破坏', cost: [{ type: 'water', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 200, effect: '在下一个自己的回合，这只宝可梦无法使用招式。' }
  ],
};
export const 古剑豹_起源帕路奇亚VSTAR: PokemonCard = {
  id: '古剑豹_起源帕路奇亚VSTAR', type: 'pokemon', name: '起源帕路奇亚VSTAR',
  hp: 280, energyType: 'water', weakness: 'electric',
  retreatCost: 2, stage: 'basic', evolvesFrom: '起源帕路奇亚V',
  isVStar: true, prizeValue: 2,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_起源帕路奇亚VSTAR'],
  ability: { name: '星耀空扉', description: '在自己的回合可以使用。选择自己弃牌区中最多3张【水】能量，以任意方式附着于自己的【水】宝可梦身上。' },
  attacks: [
    { name: '亚空潮漩', cost: [{ type: 'water', amount: 2 }], damage: 60, effect: '追加造成双方备战宝可梦数量×20点伤害。' }
  ],
};
export const 古剑豹_大牙狸: PokemonCard = {
  id: '古剑豹_大牙狸', type: 'pokemon', name: '大牙狸',
  hp: 60, energyType: 'colorless', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_大牙狸'],
  ability: { name: '毫不在意', description: '只要这只宝可梦，处于备战区，就不会受到招式的伤害。' },
  attacks: [
    { name: '终结门牙', cost: [{ type: 'colorless', amount: 2 }], damage: 30, effect: '抛掷1次硬币如果为反面，则这个招式失败。' }
  ],
};
export const 古剑豹_大尾狸: PokemonCard = {
  id: '古剑豹_大尾狸', type: 'pokemon', name: '大尾狸',
  hp: 120, energyType: 'colorless', weakness: 'fighting',
  retreatCost: 2, stage: 'stage1', evolvesFrom: '大牙狸',
  prizeValue: 1,
  imageColor: '#4488CC', cardImage: cardImages['古剑豹_大尾狸'],
  ability: { name: '勤奋门牙', description: '在自己的回合可以使用1次。从牌库上方抽取卡牌，直到自己的手牌变为5张为止。' },
  attacks: [
    { name: '长尾粉碎', cost: [{ type: 'colorless', amount: 3 }], damage: 100, effect: '抛掷1次硬币如果为反面，则这个招式失败。' }
  ],
};
export const 古剑豹_基本水能量: EnergyCard = { id: '古剑豹_基本水能量', type: 'energy', name: '基本水能量', energyType: 'water' };
export const 古剑豹_交错切换机: TrainerCard = {
  id: '古剑豹_交错切换机', type: 'trainer', name: '交错切换机', trainerType: 'item',
  description: '「交错切换机」必须同时使用2张。选择对手的1只备战宝可梦，将其与战斗宝可梦互换。然后，将自己的战斗宝可梦与备战宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_对战会员通行证: TrainerCard = {
  id: '古剑豹_对战会员通行证', type: 'trainer', name: '对战会员通行证', trainerType: 'item',
  description: '这张卡牌，只能在自己最初的回合使用。选择自己牌库中最多2张【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_珠贝: TrainerCard = {
  id: '古剑豹_珠贝', type: 'trainer', name: '珠贝', trainerType: 'supporter',
  description: '选择自己牌库中的【水】宝可梦和物品各1张，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_超级能量回收: TrainerCard = {
  id: '古剑豹_超级能量回收', type: 'trainer', name: '超级能量回收', trainerType: 'item',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。选择自己弃牌区中最多4张基本能量，在给对手看过之后，加入手牌。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_神奇糖果: TrainerCard = {
  id: '古剑豹_神奇糖果', type: 'trainer', name: '神奇糖果', trainerType: 'item',
  description: '选择自己手牌中的1张【2阶进化】宝可梦，放于自己场上能够进化成该宝可梦的【基础】宝可梦身上，跳过【1阶进化】进行进化。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_高级球: TrainerCard = {
  id: '古剑豹_高级球', type: 'trainer', name: '高级球', trainerType: 'item',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_巢穴球: TrainerCard = {
  id: '古剑豹_巢穴球', type: 'trainer', name: '巢穴球', trainerType: 'item',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_清除古龙水: TrainerCard = {
  id: '古剑豹_清除古龙水', type: 'trainer', name: '清除古龙水', trainerType: 'item',
  description: '在这个回合结束前，对手战斗宝可梦的特性，全部消除。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_滑板手的公园: TrainerCard = {
  id: '古剑豹_滑板手的公园', type: 'trainer', name: '滑板手的公园', trainerType: 'stadium',
  description: '如果双方的战斗宝可梦在【撤退】时，放于弃牌区的能量是基本能量的话，则不将该能量放于弃牌区，而是放回自己的手牌。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_厉害钓竿: TrainerCard = {
  id: '古剑豹_厉害钓竿', type: 'trainer', name: '厉害钓竿', trainerType: 'item',
  description: '选择自己弃牌区中的宝可梦和基本能量合计最多3张，在给对手看过之后，放回牌库并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_奇树: TrainerCard = {
  id: '古剑豹_奇树', type: 'trainer', name: '奇树', trainerType: 'supporter',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_宝可梦交替: TrainerCard = {
  id: '古剑豹_宝可梦交替', type: 'trainer', name: '宝可梦交替', trainerType: 'item',
  description: '将自己的战斗宝可梦与备战宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_宝可装置3_0: TrainerCard = {
  id: '古剑豹_宝可装置3_0', type: 'trainer', name: '宝可装置3.0', trainerType: 'item',
  description: '查看自己牌库上方7张卡牌，选择其中1张支援者，在给对手看过之后，加入手牌。将剩余的卡牌放回牌库并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_放逐吸尘器: TrainerCard = {
  id: '古剑豹_放逐吸尘器', type: 'trainer', name: '放逐吸尘器', trainerType: 'item',
  description: '这张卡牌，只有将自己的1张手牌，放于放逐区后才可使用。选择放于双方场上宝可梦身上的「宝可梦道具」以及场上的「竞技场」中的1张，放于放逐区。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_洗翠的沉重球: TrainerCard = {
  id: '古剑豹_洗翠的沉重球', type: 'trainer', name: '洗翠的沉重球', trainerType: 'item',
  description: '查看自己所有反面朝上的奖赏卡。选择其中1张【基础】宝可梦，与这张卡牌互换，加入手牌。',
  effectFn: (state, _side) => state,
};
export const 古剑豹_老大的指令: TrainerCard = {
  id: '古剑豹_老大的指令', type: 'trainer', name: '老大的指令', trainerType: 'supporter',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  effectFn: (state, _side) => state,
};

// ====== 猛雷鼓卡组 (601160) ======
export const 猛雷鼓_猛雷鼓ex: PokemonCard = {
  id: '猛雷鼓_猛雷鼓ex', type: 'pokemon', name: '猛雷鼓ex',
  hp: 240, energyType: 'colorless',
  retreatCost: 3, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#E8A020', cardImage: cardImages['猛雷鼓_猛雷鼓ex'],
  attacks: [
    { name: '飞溅咆哮', cost: [{ type: 'colorless', amount: 1 }], damage: 0, effect: '将自己的手牌全部放于弃牌区，从牌库上方抽取6张卡牌。' },
    { name: '极雷轰', cost: [{ type: 'electric', amount: 1 }, { type: 'fighting', amount: 1 }], damage: 70, effect: '将自己场上宝可梦身上附着的任意数量的基本能量放于弃牌区，造成其张数×70伤害。' }
  ],
};
export const 猛雷鼓_厄诡椪_碧草面具ex: PokemonCard = {
  id: '猛雷鼓_厄诡椪_碧草面具ex', type: 'pokemon', name: '厄诡椪 碧草面具ex',
  hp: 210, energyType: 'grass', weakness: 'fire',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#E8A020', cardImage: cardImages['猛雷鼓_厄诡椪 碧草面具ex'],
  ability: { name: '碧草之舞', description: '在自己的回合可以使用1次。选择自己手牌中的1张「基本【草】能量」，附着于这只宝可梦身上。然后，从自己牌库上方抽取1张卡牌。' },
  attacks: [
    { name: '万叶阵雨', cost: [{ type: 'grass', amount: 3 }], damage: 30, effect: '追加造成双方战斗宝可梦身上附着的能量数量×30伤害。' }
  ],
};
export const 猛雷鼓_光辉甲贺忍蛙: PokemonCard = {
  id: '猛雷鼓_光辉甲贺忍蛙', type: 'pokemon', name: '光辉甲贺忍蛙',
  hp: 130, energyType: 'water', weakness: 'electric',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#E8A020', cardImage: cardImages['猛雷鼓_光辉甲贺忍蛙'],
  ability: { name: '隐藏牌', description: '在自己的回合，如果将自己手牌中的1张能量放于弃牌区的话，则可使用1次。从自己牌库上方抽取2张卡牌。' },
  attacks: [
    { name: '月光手里剑', cost: [{ type: 'water', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 0, effect: '将附着于这只宝可梦身上的2个能量放于弃牌区，给对手的2只宝可梦，各造成90点伤害。' }
  ],
};
export const 猛雷鼓_怒鹦哥ex: PokemonCard = {
  id: '猛雷鼓_怒鹦哥ex', type: 'pokemon', name: '怒鹦哥ex',
  hp: 160, energyType: 'colorless', weakness: 'electric', resistance: 'fighting',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#E8A020', cardImage: cardImages['猛雷鼓_怒鹦哥ex'],
  ability: { name: '英武重抽', description: '只有在最初的自己的回合可以使用1次。将自己的手牌全部放于弃牌区，从牌库上方抽取6张卡牌。' },
  attacks: [
    { name: '鼓足干劲', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '选择自己弃牌区中最多2张基本能量，附着于1只备战宝可梦身上。' }
  ],
};
export const 猛雷鼓_吉雉鸡ex: PokemonCard = {
  id: '猛雷鼓_吉雉鸡ex', type: 'pokemon', name: '吉雉鸡ex',
  hp: 210, energyType: 'dark', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#E8A020', cardImage: cardImages['猛雷鼓_吉雉鸡ex'],
  ability: { name: '化危为吉', description: '在上一个对手的回合，如果自己的宝可梦【昏厥】的话，则在自己的回合可以使用1次。从自己牌库上方抽取3张卡牌。' },
  attacks: [
    { name: '残忍箭矢', cost: [{ type: 'colorless', amount: 3 }], damage: 0, effect: '给对手的1只宝可梦，造成100伤害。' }
  ],
};
export const 猛雷鼓_爬地翅: PokemonCard = {
  id: '猛雷鼓_爬地翅', type: 'pokemon', name: '爬地翅',
  hp: 140, energyType: 'fighting', weakness: 'psychic',
  retreatCost: 3, stage: 'basic',
  prizeValue: 1,
  imageColor: '#E8A020', cardImage: cardImages['猛雷鼓_爬地翅'],
  attacks: [
    { name: '踏平', cost: [{ type: 'fighting', amount: 1 }], damage: 0, effect: '将对手牌库上方1张卡牌放于弃牌区。' },
    { name: '烫伤怒涛', cost: [{ type: 'fighting', amount: 2 }], damage: 120, effect: '给这只宝可梦也造成90伤害。令对手的战斗宝可梦陷入【灼伤】状态。' }
  ],
};
export const 猛雷鼓_基本草能量: EnergyCard = { id: '猛雷鼓_基本草能量', type: 'energy', name: '基本草能量', energyType: 'grass' };
export const 猛雷鼓_基本斗能量: EnergyCard = { id: '猛雷鼓_基本斗能量', type: 'energy', name: '基本斗能量', energyType: 'fighting' };
export const 猛雷鼓_基本雷能量: EnergyCard = { id: '猛雷鼓_基本雷能量', type: 'energy', name: '基本雷能量', energyType: 'electric' };
export const 猛雷鼓_健行鞋: TrainerCard = {
  id: '猛雷鼓_健行鞋', type: 'trainer', name: '健行鞋', trainerType: 'item',
  description: '查看自己牌库上方1张卡牌，将那张卡牌加入手牌。或者，将那张卡牌放于弃牌区，从自己牌库上方抽取1张卡牌。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_大地容器: TrainerCard = {
  id: '猛雷鼓_大地容器', type: 'trainer', name: '大地容器', trainerType: 'item',
  description: '这张卡牌，只有将自己的1张手牌放于弃牌区后才可使用。选择自己牌库中最多2张基本能量，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_奥琳博士的气魄: TrainerCard = {
  id: '猛雷鼓_奥琳博士的气魄', type: 'trainer', name: '奥琳博士的气魄', trainerType: 'supporter',
  description: '选择自己最多2只「古代」宝可梦，各附着1张弃牌区中的基本能量。然后，从自己牌库上方抽取3张卡牌。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_巢穴球: TrainerCard = {
  id: '猛雷鼓_巢穴球', type: 'trainer', name: '巢穴球', trainerType: 'item',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_夜间担架: TrainerCard = {
  id: '猛雷鼓_夜间担架', type: 'trainer', name: '夜间担架', trainerType: 'item',
  description: '选择自己弃牌区中的1张宝可梦或1张基本能量，在给对手看过之后，加入手牌。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_宝可装置3_0: TrainerCard = {
  id: '猛雷鼓_宝可装置3_0', type: 'trainer', name: '宝可装置3.0', trainerType: 'item',
  description: '查看自己牌库上方7张卡牌，选择其中1张支援者，在给对手看过之后，加入手牌。将剩余的卡牌放回牌库并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_交替推车: TrainerCard = {
  id: '猛雷鼓_交替推车', type: 'trainer', name: '交替推车', trainerType: 'item',
  description: '将自己战斗场上的【基础】宝可梦与备战宝可梦互换。然后，回复被换入备战区的宝可梦「30」点HP。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_勇气护符: TrainerCard = {
  id: '猛雷鼓_勇气护符', type: 'trainer', name: '勇气护符', trainerType: 'tool',
  description: '身上放有这张卡牌的【基础】宝可梦的最大HP「+50」。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_宝可梦捕捉器: TrainerCard = {
  id: '猛雷鼓_宝可梦捕捉器', type: 'trainer', name: '宝可梦捕捉器', trainerType: 'item',
  description: '抛掷1次硬币如果为正面，则选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_能量回收: TrainerCard = {
  id: '猛雷鼓_能量回收', type: 'trainer', name: '能量回收', trainerType: 'item',
  description: '选择自己弃牌区中最多2张基本能量，在给对手看过之后，加入手牌。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_老大的指令: TrainerCard = {
  id: '猛雷鼓_老大的指令', type: 'trainer', name: '老大的指令', trainerType: 'supporter',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_放逐吸尘器: TrainerCard = {
  id: '猛雷鼓_放逐吸尘器', type: 'trainer', name: '放逐吸尘器', trainerType: 'item',
  description: '这张卡牌，只有将自己的1张手牌，放于放逐区后才可使用。选择放于双方场上宝可梦身上的「宝可梦道具」以及场上的「竞技场」中的1张，放于放逐区。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_高级球: TrainerCard = {
  id: '猛雷鼓_高级球', type: 'trainer', name: '高级球', trainerType: 'item',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_朋友手册: TrainerCard = {
  id: '猛雷鼓_朋友手册', type: 'trainer', name: '朋友手册', trainerType: 'item',
  description: '选择自己弃牌区中最多2张支援者，在给对手看过之后，放回牌库并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_奇树: TrainerCard = {
  id: '猛雷鼓_奇树', type: 'trainer', name: '奇树', trainerType: 'supporter',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_阻碍之塔: TrainerCard = {
  id: '猛雷鼓_阻碍之塔', type: 'trainer', name: '阻碍之塔', trainerType: 'stadium',
  description: '双方所有宝可梦身上放有的「宝可梦道具」的效果，全部消除。',
  effectFn: (state, _side) => state,
};
export const 猛雷鼓_顶尖捕捉器: TrainerCard = {
  id: '猛雷鼓_顶尖捕捉器', type: 'trainer', name: '顶尖捕捉器', trainerType: 'item',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。然后，将自己的战斗宝可梦与备战宝可梦互换。',
  effectFn: (state, _side) => state,
};

// ====== 洛奇亚卡组 (583114) ======
export const 洛奇亚_洛奇亚V: PokemonCard = {
  id: '洛奇亚_洛奇亚V', type: 'pokemon', name: '洛奇亚V',
  hp: 220, energyType: 'colorless', weakness: 'electric', resistance: 'fighting',
  retreatCost: 2, stage: 'basic',
  prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_洛奇亚V'],
  attacks: [
    { name: '读风', cost: [{ type: 'colorless', amount: 1 }], damage: 0, effect: '将自己的1张手牌放于弃牌区。然后，从自己牌库上方抽取3张卡牌。' },
    { name: '气旋俯冲', cost: [{ type: 'colorless', amount: 4 }], damage: 130, effect: '若希望，可将场上的竞技场放于弃牌区。' }
  ],
};
export const 洛奇亚_洛奇亚VSTAR: PokemonCard = {
  id: '洛奇亚_洛奇亚VSTAR', type: 'pokemon', name: '洛奇亚VSTAR',
  hp: 280, energyType: 'colorless', weakness: 'electric', resistance: 'fighting',
  retreatCost: 2, stage: 'basic', evolvesFrom: '洛奇亚V',
  isVStar: true, prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_洛奇亚VSTAR'],
  ability: { name: '星耀汇聚', description: '在自己的回合可以使用。选择自己弃牌区中最多2张【无】宝可梦（除「拥有规则的宝可梦」外），放于备战区。[对战中，己方的【VSTAR】力量只能使用1次。]' },
  attacks: [
    { name: '风暴俯冲', cost: [{ type: 'colorless', amount: 4 }], damage: 220, effect: '若希望，可将场上的竞技场放于弃牌区。' }
  ],
};
export const 洛奇亚_始祖大鸟: PokemonCard = {
  id: '洛奇亚_始祖大鸟', type: 'pokemon', name: '始祖大鸟',
  hp: 150, energyType: 'colorless', weakness: 'electric', resistance: 'fighting',
  retreatCost: 1, stage: 'stage2', evolvesFrom: '始祖小鸟',
  prizeValue: 1,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_始祖大鸟'],
  ability: { name: '原始涡轮', description: '在自己的回合可以使用1次。选择自己牌库中最多2张特殊能量，附着于自己的1只宝可梦身上。并重洗牌库。' },
  attacks: [
    { name: '高速之翼', cost: [{ type: 'colorless', amount: 3 }], damage: 120 }
  ],
};
export const 洛奇亚_霓虹鱼V: PokemonCard = {
  id: '洛奇亚_霓虹鱼V', type: 'pokemon', name: '霓虹鱼V',
  hp: 170, energyType: 'water', weakness: 'electric',
  retreatCost: 1, stage: 'basic',
  prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_霓虹鱼V'],
  ability: { name: '夜光信号', description: '在自己的回合，当将这张卡牌从手牌使出放于备战区时，可使用1次。选择自己牌库中的1张支援者，在给对手看过之后，加入手牌。并重洗牌库。' },
  attacks: [
    { name: '水流回转', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 120, effect: '将这只宝可梦，以及放于其身上的所有卡牌，放回自己的牌库并重洗牌库。' }
  ],
};
export const 洛奇亚_怒鹦哥ex: PokemonCard = {
  id: '洛奇亚_怒鹦哥ex', type: 'pokemon', name: '怒鹦哥ex',
  hp: 160, energyType: 'colorless', weakness: 'electric', resistance: 'fighting',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_怒鹦哥ex'],
  ability: { name: '英武重抽', description: '只有在最初的自己的回合可以使用1次。将自己的手牌全部放于弃牌区，从牌库上方抽取6张卡牌。' },
  attacks: [
    { name: '鼓足干劲', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '选择自己弃牌区中最多2张基本能量，附着于1只备战宝可梦身上。' }
  ],
};
export const 洛奇亚_铁臂膀ex: PokemonCard = {
  id: '洛奇亚_铁臂膀ex', type: 'pokemon', name: '铁臂膀ex',
  hp: 230, energyType: 'electric', weakness: 'fighting',
  retreatCost: 4, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_铁臂膀ex'],
  attacks: [
    { name: '臂膀压制', cost: [{ type: 'electric', amount: 2 }, { type: 'colorless', amount: 1 }], damage: 160 },
    { name: '多谢款待', cost: [{ type: 'electric', amount: 1 }, { type: 'colorless', amount: 3 }], damage: 120, effect: '如果因为这个招式的伤害，对手的宝可梦【昏厥】的话，则多拿取1张奖赏卡。' }
  ],
};
export const 洛奇亚_厄诡椪_水井面具ex: PokemonCard = {
  id: '洛奇亚_厄诡椪_水井面具ex', type: 'pokemon', name: '厄诡椪 水井面具ex',
  hp: 210, energyType: 'water', weakness: 'electric',
  retreatCost: 1, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_厄诡椪 水井面具ex'],
  attacks: [
    { name: '啜泣', cost: [{ type: 'colorless', amount: 1 }], damage: 20, effect: '在下一个对手的回合，受到这个招式影响的宝可梦，无法撤退。' },
    { name: '激流水泵', cost: [{ type: 'water', amount: 1 }, { type: 'colorless', amount: 2 }], damage: 100, effect: '若希望，可选择这只宝可梦身上附着的3个能量，放回牌库并重洗牌库。在这种情况下，给对手的1只备战宝可梦，也造成120伤害。' }
  ],
};
export const 洛奇亚_月月熊_赫月ex: PokemonCard = {
  id: '洛奇亚_月月熊_赫月ex', type: 'pokemon', name: '月月熊 赫月ex',
  hp: 260, energyType: 'colorless', weakness: 'fighting',
  retreatCost: 3, stage: 'basic',
  isEx: true, prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_月月熊 赫月ex'],
  ability: { name: '老练招式', description: '这只宝可梦使用「血月」所需能量会减少与对手已经获得的奖赏卡张数相同数量的【无】能量。' },
  attacks: [
    { name: '血月', cost: [{ type: 'colorless', amount: 5 }], damage: 240, effect: '在下一个自己的回合，这只宝可梦无法使用招式。' }
  ],
};
export const 洛奇亚_诡角鹿V: PokemonCard = {
  id: '洛奇亚_诡角鹿V', type: 'pokemon', name: '诡角鹿V',
  hp: 220, energyType: 'colorless', weakness: 'fighting',
  retreatCost: 2, stage: 'basic',
  prizeValue: 2,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_诡角鹿V'],
  ability: { name: '拓荒之路', description: '在自己的回合，当这只宝可梦从备战区被放入战斗场时，可使用1次。选择任意数量的附着于自己场上宝可梦身上的能量，转附于这只宝可梦身上。' },
  attacks: [
    { name: '屏障猛攻', cost: [{ type: 'colorless', amount: 3 }], damage: 40, effect: '造成这只宝可梦身上附有的能量数量×40点伤害。' }
  ],
};
export const 洛奇亚_泡沫栗鼠: PokemonCard = {
  id: '洛奇亚_泡沫栗鼠', type: 'pokemon', name: '泡沫栗鼠',
  hp: 70, energyType: 'colorless', weakness: 'fighting',
  retreatCost: 1, stage: 'basic',
  prizeValue: 1,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_泡沫栗鼠'],
  attacks: [
    { name: '敲打', cost: [{ type: 'colorless', amount: 1 }], damage: 10 },
    { name: '扫除', cost: [{ type: 'colorless', amount: 2 }], damage: 0, effect: '选择放于对手场上宝可梦身上最多2张「宝可梦道具」，放于弃牌区。' }
  ],
};
export const 洛奇亚_奇诺栗鼠: PokemonCard = {
  id: '洛奇亚_奇诺栗鼠', type: 'pokemon', name: '奇诺栗鼠',
  hp: 110, energyType: 'colorless', weakness: 'fighting',
  retreatCost: 1, stage: 'stage1', evolvesFrom: '泡沫栗鼠',
  prizeValue: 1,
  imageColor: '#D8D0F8', cardImage: cardImages['洛奇亚_奇诺栗鼠'],
  attacks: [
    { name: '重掴', cost: [{ type: 'colorless', amount: 1 }], damage: 30 },
    { name: '特殊滚动', cost: [{ type: 'colorless', amount: 2 }], damage: 70, effect: '造成这只宝可梦身上附着的特殊能量张数×70伤害。' }
  ],
};
export const 洛奇亚_双重涡轮能量: EnergyCard = { id: '洛奇亚_双重涡轮能量', type: 'energy', name: '双重涡轮能量', energyType: 'colorless', isSpecial: true };
export const 洛奇亚_喷射能量: EnergyCard = { id: '洛奇亚_喷射能量', type: 'energy', name: '喷射能量', energyType: 'colorless', isSpecial: true };
export const 洛奇亚_馈赠能量: EnergyCard = { id: '洛奇亚_馈赠能量', type: 'energy', name: '馈赠能量', energyType: 'colorless', isSpecial: true };
export const 洛奇亚_薄雾能量: EnergyCard = { id: '洛奇亚_薄雾能量', type: 'energy', name: '薄雾能量', energyType: 'colorless', isSpecial: true };
export const 洛奇亚_遗赠能量: EnergyCard = { id: '洛奇亚_遗赠能量', type: 'energy', name: '遗赠能量', energyType: 'colorless', isSpecial: true };
export const 洛奇亚_博士的研究: TrainerCard = {
  id: '洛奇亚_博士的研究', type: 'trainer', name: '博士的研究', trainerType: 'supporter',
  description: '将自己的手牌全部放于弃牌区，从牌库上方抽取7张卡牌。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_老大的指令: TrainerCard = {
  id: '洛奇亚_老大的指令', type: 'trainer', name: '老大的指令', trainerType: 'supporter',
  description: '选择对手的1只备战宝可梦，将其与战斗宝可梦互换。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_高级球: TrainerCard = {
  id: '洛奇亚_高级球', type: 'trainer', name: '高级球', trainerType: 'item',
  description: '这张卡牌，只有将自己的2张手牌放于弃牌区后才可使用。选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_捕获香氛: TrainerCard = {
  id: '洛奇亚_捕获香氛', type: 'trainer', name: '捕获香氛', trainerType: 'item',
  description: '抛掷1次硬币。如果为正面则从自己牌库中选择1张进化宝可梦，如果为反面则从自己牌库中选择1张【基础】宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_奇树: TrainerCard = {
  id: '洛奇亚_奇树', type: 'trainer', name: '奇树', trainerType: 'supporter',
  description: '双方玩家，各将自己所有的手牌反面朝上重洗，放回牌库下方。然后，各从牌库上方抽取与自己剩余奖赏卡张数相同数量的卡牌。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_巢穴球: TrainerCard = {
  id: '洛奇亚_巢穴球', type: 'trainer', name: '巢穴球', trainerType: 'item',
  description: '选择自己牌库中的1张【基础】宝可梦，放于备战区。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_桌台市: TrainerCard = {
  id: '洛奇亚_桌台市', type: 'trainer', name: '桌台市', trainerType: 'stadium',
  description: '双方玩家，每次在自己的回合有1次机会，可抛掷1次硬币。如果为正面，则选择自己牌库中的1张宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};
export const 洛奇亚_吉尼亚: TrainerCard = {
  id: '洛奇亚_吉尼亚', type: 'trainer', name: '吉尼亚', trainerType: 'supporter',
  description: '选择自己牌库中最多2张进化宝可梦，在给对手看过之后，加入手牌。并重洗牌库。',
  effectFn: (state, _side) => state,
};

// Auto-share trainer effects: cards with the same name share the first non-noop effectFn found
const _allTrainers: TrainerCard[] = [
  友好宝芬, 巢穴球, 高级球, 博士的研究, 奇树, 老大的指令, 反击捕捉器, 夜间担架,
  厉害钓竿, 大地容器, 派帕, 宝可梦交替, 交替推车, 离洞绳, 放逐吸尘器, 捕获香氛,
  超级球, 电气发生器, 能量回收, 裁判, 杜娟, 对战会员通行证, 神奇糖果,
  喷火龙ex_友好宝芬, 喷火龙ex_神奇糖果, 喷火龙ex_高级球, 喷火龙ex_巢穴球,
  喷火龙ex_奇树, 喷火龙ex_老大的指令, 喷火龙ex_反击捕捉器, 喷火龙ex_夜间担架,
  喷火龙ex_厉害钓竿, 喷火龙ex_派帕, 喷火龙ex_博士的研究, 喷火龙ex_朋友手册,
  喷火龙ex_秘密箱, 喷火龙ex_弗图博士的剧本, 喷火龙ex_捩木, 喷火龙ex_不服输头带,
  喷火龙ex_森林封印石, 喷火龙ex_阻碍之塔, 喷火龙ex_崩塌的竞技场,
  沙奈朵ex_反击捕捉器, 沙奈朵ex_巢穴球, 沙奈朵ex_能量转移, 沙奈朵ex_洗翠的沉重球,
  沙奈朵ex_夜间担架, 沙奈朵ex_招式学习器_进化, 沙奈朵ex_招式学习器_退化,
  沙奈朵ex_高级球, 沙奈朵ex_博士的研究, 沙奈朵ex_奇树, 沙奈朵ex_派帕,
  沙奈朵ex_弗图博士的剧本, 沙奈朵ex_深钵镇, 沙奈朵ex_厉害钓竿,
  沙奈朵ex_大地容器, 沙奈朵ex_秘密箱, 沙奈朵ex_友好宝芬,
  密勒顿ex_电气发生器, 密勒顿ex_博士的研究, 密勒顿ex_老大的指令, 密勒顿ex_通顶雪道,
  密勒顿ex_高级球, 密勒顿ex_巢穴球, 密勒顿ex_派帕, 密勒顿ex_奇树, 密勒顿ex_裁判,
  密勒顿ex_勇气护符, 密勒顿ex_森林封印石, 密勒顿ex_交替推车, 密勒顿ex_离洞绳,
  密勒顿ex_放逐吸尘器, 密勒顿ex_崩塌的竞技场,
  洛奇亚_博士的研究, 洛奇亚_老大的指令, 洛奇亚_高级球, 洛奇亚_捕获香氛,
  洛奇亚_奇树, 洛奇亚_巢穴球, 洛奇亚_桌台市, 洛奇亚_吉尼亚,
  古剑豹_高级球, 古剑豹_巢穴球, 古剑豹_神奇糖果, 古剑豹_奇树, 古剑豹_老大的指令,
  古剑豹_厉害钓竿, 古剑豹_放逐吸尘器, 古剑豹_宝可梦交替, 古剑豹_对战会员通行证,
  古剑豹_洗翠的沉重球, 古剑豹_珠贝, 古剑豹_超级能量回收, 古剑豹_清除古龙水,
  古剑豹_滑板手的公园, 古剑豹_交错切换机, 古剑豹_宝可装置3_0,
  猛雷鼓_巢穴球, 猛雷鼓_大地容器, 猛雷鼓_夜间担架, 猛雷鼓_高级球, 猛雷鼓_老大的指令,
  猛雷鼓_放逐吸尘器, 猛雷鼓_交替推车, 猛雷鼓_能量回收, 猛雷鼓_朋友手册, 猛雷鼓_奇树,
  猛雷鼓_健行鞋, 猛雷鼓_奥琳博士的气魄, 猛雷鼓_勇气护符, 猛雷鼓_宝可装置3_0,
  猛雷鼓_宝可梦捕捉器, 猛雷鼓_阻碍之塔, 猛雷鼓_顶尖捕捉器,
];

const _effectByName = new Map<string, TrainerCard['effectFn']>();
const _noopStr = ((state: GameState) => state).toString();

for (const t of _allTrainers) {
  const fnStr = t.effectFn.toString();
  const isNoop = fnStr.includes('_side') && fnStr.includes('=> state') && fnStr.length < 40;
  if (!isNoop && !_effectByName.has(t.name)) {
    _effectByName.set(t.name, t.effectFn);
  }
}

for (const t of _allTrainers) {
  const fnStr = t.effectFn.toString();
  const isNoop = fnStr.includes('_side') && fnStr.includes('=> state') && fnStr.length < 40;
  if (isNoop && _effectByName.has(t.name)) {
    t.effectFn = _effectByName.get(t.name)!;
  }
}