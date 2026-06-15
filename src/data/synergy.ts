/* ============================================================
   Synergy / combo suggestions — "forged to go together".
   Maps a product to a curated loadout (real game logic where
   possible: gear that completes a build, currency to fuel it).
   ============================================================ */

import { ALL_NORM, getProduct, type NormProduct } from './catalog'

interface SynergyDef {
  title: string
  reason: string
  items: string[]
}

const SYNERGY: Record<string, SynergyDef> = {
  'batman-arkham-knight': {
    title: 'Complete the Arkham Loadout',
    reason:
      'The Soultaker Sword stacks bleed on the Knight’s passive — fuel it with credits and never run dry on energy.',
    items: ['soultaker-sword', 'power-credits', 'energy-refills'],
  },
  'batman-flashpoint': {
    title: 'Thomas Wayne, Fully Armed',
    reason:
      'Mother Box regen + lifesteal makes Flashpoint Batman unkillable. Top up Nth Metal to forge the gear.',
    items: ['mother-box', 'nth-metal', 'power-credits'],
  },
  'deathstroke-flashpoint': {
    title: 'Terminator Crit Build',
    reason:
      'Claw of Horus pushes Deathstroke’s crits over the top. Crystals keep the premium pulls coming.',
    items: ['claw-of-horus', 'crystals', 'power-credits'],
  },
  'mother-box': {
    title: 'Power-Regen Core',
    reason: 'Pair the Box with a frontline diamond and energy to grind it forever.',
    items: ['batman-flashpoint', 'energy-refills', 'power-credits'],
  },
  'soultaker-sword': {
    title: 'Bleed Everything',
    reason: 'The sword loves a fast basic-attacker. Arm the Knight and keep credits flowing.',
    items: ['batman-arkham-knight', 'power-credits', 'nth-metal'],
  },
}

const FALLBACK: SynergyDef = {
  title: 'Forged To Go Together',
  reason: 'Smiths who bought this also stocked up on these.',
  items: ['power-credits', 'mother-box', 'energy-refills'],
}

export interface SynergyResult {
  title: string
  reason: string
  items: NormProduct[]
}

export function getSynergy(id: string): SynergyResult {
  const def = SYNERGY[id] ?? FALLBACK
  const items = def.items
    .filter((i) => i !== id)
    .map((i) => getProduct(i))
    .filter((p): p is NormProduct => Boolean(p))

  // Ensure at least 3 suggestions
  if (items.length < 3) {
    for (const p of ALL_NORM) {
      if (items.length >= 3) break
      if (p.id !== id && !items.find((x) => x.id === p.id)) items.push(p)
    }
  }
  return { title: def.title, reason: def.reason, items: items.slice(0, 3) }
}
