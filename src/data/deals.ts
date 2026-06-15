/* ============================================================
   Bonus deals — the three banner offers, as structured data
   plus a live stacking-bonus calculator.
   ============================================================ */

export interface BonusLine {
  amount: string
  label: string
}

export interface DealTier {
  id: string
  index: string
  kicker: string
  title: string
  condition: string
  image: string
  lines: BonusLine[]
  note?: string
  tone: 'gold' | 'ember' | 'patina'
}

export const DEAL_TIERS: DealTier[] = [
  {
    id: 'first-purchase',
    index: '01',
    kicker: 'One-time',
    title: 'First Purchase Bonus',
    condition: 'On your very first order',
    image: '/assets/banners/bonus-first-purchase.png',
    tone: 'gold',
    lines: [
      { amount: '5,000,000', label: 'Power Credits' },
      { amount: '5,000', label: 'Nth Metal' },
      { amount: '2,000', label: 'Each Crystal' },
      { amount: '500', label: 'Energy Refills' },
      { amount: '30,000', label: 'Vallorium Alloy' },
    ],
  },
  {
    id: 'over-25',
    index: '02',
    kicker: 'Stacks',
    title: 'Orders Over $25',
    condition: 'Spend $25 or more',
    image: '/assets/banners/bonus-over-25.png',
    tone: 'ember',
    lines: [{ amount: '+$5', label: 'added to your order' }],
    note: 'Reply to the confirmation email with your requested item(s).',
  },
  {
    id: 'over-50',
    index: '03',
    kicker: 'Stacks ×',
    title: 'Orders Over $50',
    condition: 'Spend $50 or more',
    image: '/assets/banners/bonus-over-50.png',
    tone: 'patina',
    lines: [{ amount: '+$15', label: 'per $50 spent' }],
    note: 'Rewards stack — $100 spent = $30 bonus, $150 = $45, and so on.',
  },
]

export interface BonusResult {
  bonus: number
  tier: string
  next?: { at: number; gain: string }
}

/** Mirrors the banner rules: $50+ pays $15 per $50; else $25+ pays $5. */
export function calcBonus(subtotal: number): BonusResult {
  if (subtotal >= 50) {
    const steps = Math.floor(subtotal / 50)
    return {
      bonus: steps * 15,
      tier: 'Orders Over $50',
      next: { at: (steps + 1) * 50, gain: `$${(steps + 1) * 15} bonus` },
    }
  }
  if (subtotal >= 25) {
    return {
      bonus: 5,
      tier: 'Orders Over $25',
      next: { at: 50, gain: '$15 bonus (stacking)' },
    }
  }
  return {
    bonus: 0,
    tier: 'No bonus yet',
    next: { at: 25, gain: '$5 bonus' },
  }
}
