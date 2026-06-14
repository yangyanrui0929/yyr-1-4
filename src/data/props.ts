import type { Prop } from '@/types'

export const PROPS: Prop[] = [
  {
    id: 'p1',
    name: '折扇',
    emoji: '🪭',
    cost: 30,
    rarity: '普通',
    tags: ['爱情', '才子佳人', '婉约', '成长'],
    description: '精致的宣纸折扇，轻轻一展，才子风流。适合讲儿女情长、才子佳人的故事。',
    immersionBonus: 12,
    stock: 0,
    maxStock: 3,
  },
  {
    id: 'p2',
    name: '惊堂木',
    emoji: '🔨',
    cost: 35,
    rarity: '普通',
    tags: ['官场', '历史', '战争', '谋略', '义气'],
    description: '沉稳厚重的檀木惊堂木，一拍之下，满座皆惊。适合讲历史演义、官场故事。',
    immersionBonus: 12,
    stock: 0,
    maxStock: 3,
  },
  {
    id: 'p3',
    name: '灯影纸人',
    emoji: '🎎',
    cost: 80,
    rarity: '稀有',
    tags: ['神怪', '灵异', '悬疑'],
    description: '薄如蝉翼的皮影纸人，灯火摇曳间似有幽魂浮动。稀有道具，讲述神怪灵异故事时可触发隐藏插话。',
    immersionBonus: 20,
    stock: 0,
    maxStock: 1,
  },
  {
    id: 'p4',
    name: '烟香',
    emoji: '🪔',
    cost: 25,
    rarity: '普通',
    tags: ['江湖', '武侠', '热血'],
    description: '一缕幽香的古龙涎香，烟雾缭绕，江湖意境。适合讲江湖恩怨、武侠热血的故事。',
    immersionBonus: 10,
    stock: 0,
    maxStock: 3,
  },
  {
    id: 'p5',
    name: '破旧地图',
    emoji: '🗺️',
    cost: 75,
    rarity: '稀有',
    tags: ['历史', '谋略', '冒险', '励志'],
    description: '泛黄的破旧古地图，山川关隘历历在目。稀有道具，讲述历史演义、冒险故事时可触发隐藏插话。',
    immersionBonus: 18,
    stock: 0,
    maxStock: 1,
  },
]

export function initProps(): Prop[] {
  return PROPS.map((p) => ({ ...p }))
}
