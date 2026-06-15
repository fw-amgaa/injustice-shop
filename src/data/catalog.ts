/* ============================================================
   Catalog — typed product data for Injustice Mobile Mods.
   Frontend-only source of truth; swappable for an API later.
   ============================================================ */

export type Rarity = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond'

export type Category = 'cards' | 'currency' | 'gear'

export interface Stars {
  /** Promotion level, e.g. 'X' (elite) or a number as displayed in-game. */
  level: string
  /** Numeric star count for sorting/filtering. */
  count: number
}

export interface CharacterCard {
  id: string
  category: 'cards'
  name: string
  /** Version / set label, e.g. "Arkham Knight", "Flashpoint". */
  version: string
  image: string
  rarity: Rarity
  star: Stars
  /** In-game character level shown on the card. */
  charLevel: number
  power: number
  health: number
  price: number
  /** Optional struck-through original price for discount display. */
  compareAt?: number
  isNew?: boolean
  isBestSeller?: boolean
  /** Faction for filtering: DC heroes/villains or Mortal Kombat guests. */
  faction: 'dc' | 'mk'
  tagline: string
}

export interface CurrencyProduct {
  id: string
  category: 'currency'
  name: string
  amount: string
  image: string
  rarity: Rarity
  price: number
  /** Accent used for the glow on this currency's icon. */
  accent: string
  blurb: string
}

export const RARITY_META: Record<
  Rarity,
  { label: string; color: string; ring: string }
> = {
  bronze: { label: 'Bronze', color: 'var(--color-rarity-bronze)', ring: 'rgba(205,127,50,0.6)' },
  silver: { label: 'Silver', color: 'var(--color-rarity-silver)', ring: 'rgba(199,208,224,0.6)' },
  gold: { label: 'Gold', color: 'var(--color-rarity-gold)', ring: 'rgba(245,197,66,0.65)' },
  platinum: { label: 'Platinum', color: 'var(--color-rarity-platinum)', ring: 'rgba(87,224,200,0.65)' },
  diamond: { label: 'Diamond', color: 'var(--color-rarity-diamond)', ring: 'rgba(77,181,255,0.7)' },
}

export const CHARACTER_CARDS: CharacterCard[] = [
  {
    id: 'batman-arkham-knight',
    category: 'cards',
    name: 'Batman',
    version: 'Arkham Knight',
    image: '/assets/cards/batman-arkham-knight.png',
    rarity: 'diamond',
    star: { level: 'X', count: 10 },
    charLevel: 60,
    power: 82_000,
    health: 179_000,
    price: 14.99,
    compareAt: 19.99,
    isNew: true,
    isBestSeller: true,
    faction: 'dc',
    tagline: 'The Dark Knight, weaponized. Bleed-out passive shreds tanks.',
  },
  {
    id: 'batman-flashpoint',
    category: 'cards',
    name: 'Batman',
    version: 'Flashpoint',
    image: '/assets/cards/batman-flashpoint.png',
    rarity: 'diamond',
    star: { level: 'X', count: 10 },
    charLevel: 60,
    power: 99_000,
    health: 179_000,
    price: 16.99,
    isNew: true,
    isBestSeller: true,
    faction: 'dc',
    tagline: 'Thomas Wayne with a gun and a grudge. Lifesteal monster.',
  },
  {
    id: 'deathstroke-flashpoint',
    category: 'cards',
    name: 'Deathstroke',
    version: 'Flashpoint',
    image: '/assets/cards/deathstroke-flashpoint.png',
    rarity: 'gold',
    star: { level: 'X', count: 10 },
    charLevel: 60,
    power: 85_000,
    health: 154_000,
    price: 12.99,
    isNew: true,
    isBestSeller: true,
    faction: 'dc',
    tagline: 'The Terminator. Crits stack faster than you can block.',
  },
]

export const CURRENCY_PRODUCTS: CurrencyProduct[] = [
  {
    id: 'power-credits',
    category: 'currency',
    name: 'Power Credits',
    amount: '2,500,000',
    image: '/assets/currency/power-credits.png',
    rarity: 'gold',
    price: 9.99,
    accent: 'var(--color-gold)',
    blurb: 'Max-level your whole roster. The universal upgrade currency.',
  },
  {
    id: 'nth-metal',
    category: 'currency',
    name: 'Nth Metal',
    amount: '2,500',
    image: '/assets/currency/nth-metal.png',
    rarity: 'platinum',
    price: 7.99,
    accent: 'var(--color-rarity-platinum)',
    blurb: 'Forge and ascend gear. The rarest crafting resource in the game.',
  },
  {
    id: 'vallorium-alloy',
    category: 'currency',
    name: 'Vallorium Alloy',
    amount: '15,000',
    image: '/assets/currency/vallorium-alloy.png',
    rarity: 'silver',
    price: 6.99,
    accent: 'var(--color-rarity-silver)',
    blurb: 'Promote characters past their cap. Stockpile for new releases.',
  },
  {
    id: 'crystals',
    category: 'currency',
    name: 'Crystals',
    amount: '1,000 / each',
    image: '/assets/currency/crystals.png',
    rarity: 'diamond',
    price: 11.99,
    accent: 'var(--color-violet)',
    blurb: 'Premium pulls and bundles. Red, green, blue & pink — your call.',
  },
  {
    id: 'energy-refills',
    category: 'currency',
    name: 'Energy Refills',
    amount: '250',
    image: '/assets/currency/energy-refills.png',
    rarity: 'diamond',
    price: 8.99,
    accent: 'var(--color-neon)',
    blurb: 'Never stop grinding. Instant full energy, 250 times over.',
  },
  {
    id: 'alliance-credits',
    category: 'currency',
    name: 'Alliance Credits',
    amount: '250',
    image: '/assets/currency/alliance-credits.png',
    rarity: 'silver',
    price: 5.99,
    accent: 'var(--color-rarity-silver)',
    blurb: 'Stock the alliance store. Snag exclusive support cards & gear.',
  },
]

/** Cards spotlighted in the hero rotation. */
export const FEATURED_CARDS = CHARACTER_CARDS

export const BEST_SELLERS = CHARACTER_CARDS.filter((c) => c.isBestSeller)

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`
}

export function formatStat(value: number): string {
  if (value >= 1000) return `${Math.round(value / 1000)}K`
  return `${value}`
}

/* ============================================================
   Gear — end-game items & sets (no source art → forged emblem).
   Names are real Injustice Mobile gear from the cycle data.
   ============================================================ */

export type GearTone = 'gold' | 'ember' | 'patina' | 'steel'

export interface GearProduct {
  id: string
  category: 'gear'
  name: string
  set: string
  rarity: Rarity
  price: number
  blurb: string
  /** Short glyph rendered inside a forged roundel. */
  emblem: string
  tone: GearTone
  isBestSeller?: boolean
}

export const GEAR_PRODUCTS: GearProduct[] = [
  {
    id: 'soultaker-sword',
    category: 'gear',
    name: 'Soultaker Sword',
    set: 'Ancient Katana — Ascended',
    rarity: 'gold',
    price: 13.99,
    blurb: 'Katana of the demon Arkham. Bleed on every basic, forever.',
    emblem: '刀',
    tone: 'ember',
    isBestSeller: true,
  },
  {
    id: 'astro-harness',
    category: 'gear',
    name: 'Astro-Harness',
    set: 'Astro Force — Ascended',
    rarity: 'platinum',
    price: 12.49,
    blurb: "Darkseid's harness. Unblockable specials that ignore armor.",
    emblem: 'Ω',
    tone: 'patina',
  },
  {
    id: 'mother-box',
    category: 'gear',
    name: 'Mother Box',
    set: 'Alien Artifact — Ascended',
    rarity: 'diamond',
    price: 15.99,
    blurb: 'New Genesis tech. Boom-tube power regen the meta fears.',
    emblem: '◈',
    tone: 'gold',
    isBestSeller: true,
  },
  {
    id: 'nekrons-scythe',
    category: 'gear',
    name: "Nekron's Scythe",
    set: 'Black Power Battery — Ascended',
    rarity: 'diamond',
    price: 15.49,
    blurb: 'Lord of the Black. Heal-reversal that ends regen teams.',
    emblem: '⚰',
    tone: 'patina',
  },
  {
    id: 'tantu-totem',
    category: 'gear',
    name: 'Tantu Totem',
    set: 'Totem — Ascended',
    rarity: 'gold',
    price: 11.99,
    blurb: "The Totem's full might. Power gain on every tag-in.",
    emblem: '𓁹',
    tone: 'ember',
  },
  {
    id: 'claw-of-horus',
    category: 'gear',
    name: 'Claw of Horus',
    set: 'War Gauntlet — Ascended',
    rarity: 'gold',
    price: 11.49,
    blurb: "Hawkgirl's Nth-metal claw. Crit damage that breaks tanks.",
    emblem: '𓂀',
    tone: 'gold',
  },
  {
    id: 'the-ibistick',
    category: 'gear',
    name: 'The Ibistick',
    set: 'Mysterious Artifact — Ascended',
    rarity: 'platinum',
    price: 10.99,
    blurb: 'Reality-bending wand. Drain power on every special hit.',
    emblem: '𓋹',
    tone: 'patina',
  },
  {
    id: 'quake-engine',
    category: 'gear',
    name: 'Quake Engine',
    set: 'Time Capsule — Ascended',
    rarity: 'silver',
    price: 9.49,
    blurb: 'Stutter-step the clock. Bonus energy at the start of battle.',
    emblem: '⏃',
    tone: 'steel',
  },
  {
    id: 'survivor-4th-world',
    category: 'gear',
    name: '4th World Survivor Set',
    set: 'Survivor Gear — Full Set',
    rarity: 'diamond',
    price: 24.99,
    blurb: 'Complete Apokoliptian set. The cycle’s most-wanted survivor gear.',
    emblem: '𝟜',
    tone: 'gold',
    isBestSeller: true,
  },
  {
    id: 'survivor-lexcorp',
    category: 'gear',
    name: 'LexCorp Survivor Set',
    set: 'Survivor Gear — Full Set',
    rarity: 'platinum',
    price: 22.99,
    blurb: 'Luthor-engineered armor. Pure stat-stick efficiency.',
    emblem: 'L',
    tone: 'patina',
  },
  {
    id: 'survivor-loa',
    category: 'gear',
    name: 'League of Assassins Set',
    set: 'Survivor Gear — Full Set',
    rarity: 'gold',
    price: 21.99,
    blurb: "Ra's al Ghul's finest. Crit and lifesteal for the patient.",
    emblem: '卐',
    tone: 'ember',
  },
  {
    id: 'survivor-ss-companions',
    category: 'gear',
    name: 'Suicide Squad Companions',
    set: 'Survivor Gear — Full Set',
    rarity: 'gold',
    price: 21.49,
    blurb: 'Task Force X support gear. Chaos that pays dividends.',
    emblem: 'X',
    tone: 'steel',
  },
]

/* ============================================================
   Unified product helpers (grids, cart, detail, search)
   ============================================================ */

export type AnyProduct = CharacterCard | CurrencyProduct | GearProduct

export interface NormProduct {
  id: string
  category: Category
  name: string
  /** Secondary label (version / amount / set). */
  sub: string
  rarity: Rarity
  price: number
  compareAt?: number
  image?: string
  emblem?: string
  tone?: GearTone
  blurb?: string
  isNew?: boolean
  isBestSeller?: boolean
}

export const ALL_PRODUCTS: AnyProduct[] = [
  ...CHARACTER_CARDS,
  ...CURRENCY_PRODUCTS,
  ...GEAR_PRODUCTS,
]

export function normalize(p: AnyProduct): NormProduct {
  if (p.category === 'cards') {
    return {
      id: p.id,
      category: 'cards',
      name: p.name,
      sub: p.version,
      rarity: p.rarity,
      price: p.price,
      compareAt: p.compareAt,
      image: p.image,
      blurb: p.tagline,
      isNew: p.isNew,
      isBestSeller: p.isBestSeller,
    }
  }
  if (p.category === 'currency') {
    return {
      id: p.id,
      category: 'currency',
      name: p.name,
      sub: p.amount,
      rarity: p.rarity,
      price: p.price,
      image: p.image,
      blurb: p.blurb,
    }
  }
  return {
    id: p.id,
    category: 'gear',
    name: p.name,
    sub: p.set,
    rarity: p.rarity,
    price: p.price,
    emblem: p.emblem,
    tone: p.tone,
    blurb: p.blurb,
    isBestSeller: p.isBestSeller,
  }
}

export const ALL_NORM: NormProduct[] = ALL_PRODUCTS.map(normalize)

export function getProduct(id: string): NormProduct | undefined {
  return ALL_NORM.find((p) => p.id === id)
}

export function getRawProduct(id: string): AnyProduct | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id)
}

export const CATEGORY_META: Record<
  Category,
  { label: string; tagline: string }
> = {
  cards: {
    label: 'Character Cards',
    tagline: 'Elite, max-promoted fighters forged for the arena.',
  },
  currency: {
    label: 'Currency',
    tagline: 'Credits, metal, crystals & energy — fuel the grind.',
  },
  gear: {
    label: 'Gear & Sets',
    tagline: 'Ascended end-game gear and full survivor sets.',
  },
}

export const TONE_HEX: Record<GearTone, string> = {
  gold: '#e8b33d',
  ember: '#f2641b',
  patina: '#57a0b8',
  steel: '#b8b2a6',
}
