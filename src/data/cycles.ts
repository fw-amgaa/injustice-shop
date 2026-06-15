/* ============================================================
   Injustice Mobile rotation cycles — "This Week in Injustice".
   Encoded with anchor dates so status computes from the date.
   Projections (the game deviates for holidays); labelled as such.
   ============================================================ */

const DAY = 86_400_000
const WEEK = 7 * DAY

function parse(d: string): number {
  // d = 'YYYY-MM-DD' parsed as UTC midnight
  const [y, m, day] = d.split('-').map(Number)
  return Date.UTC(y, m - 1, day)
}
function dayStartUTC(now: Date): number {
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
}

/* ---------- Weekly Challenge (54-week loop) ---------- */
export const WEEKLY_CHALLENGES: string[] = [
  'Batman / Gaslight',
  'Green Lantern / Red Son',
  'Superman / Injustice 2',
  'The Arkham Knight / Arkham Knight',
  'Aquaman / Prime',
  'Batman / Blackest Night',
  'Sinestro / Antimatter',
  'Wonder Woman / Dawn of Justice',
  'Scorpion / Mortal Kombat X',
  'Batgirl / Arkham Knight',
  'Zatanna',
  'Superman / New 52',
  'Darkseid / Prime',
  'Hawkgirl / Earth 2',
  'Hal Jordan / Yellow Lantern',
  'Martian Manhunter / Prime',
  'Batgirl / Prime',
  'Superman / Godfall',
  'Scorpion / Mortal Kombat',
  'Hawkgirl / Regime',
  'Aquaman / Injustice 2',
  'Bane / Luchador',
  'Hawkgirl / Blackest Night',
  'Green Lantern / Red Lantern Hal Jordan',
  'Lord Joker / Batman Ninja',
  'Lobo / Bounty Hunter',
  'Killer Croc / Arkham',
  'Killer Frost / Prime',
  'Black Adam / Kahndaq',
  'Deadshot / Suicide Squad',
  'Green Lantern / Jessica Cruz Rebirth',
  'Harley Quinn / Suicide Squad',
  'Superman / Dawn of Justice',
  'Batman / Beyond Animated',
  'Raven / Prime',
  'Solomon Grundy / Earth 2',
  'Static / Prime',
  'Batman / Flashpoint',
  'John Stewart / Green Lantern',
  'The Flash / Earth 2',
  'Darkseid / Apokolips',
  'Catwoman / Arkham Knight',
  'Martian Manhunter / Blackest Night',
  'The Joker / Arkham Origins',
  'Green Arrow / Rebirth',
  'Raven / Teen Titans',
  'Wonder Woman / New 52',
  'The Joker / Suicide Squad',
  'Catwoman / Ame-Comi',
  'Harley Quinn / Arkham Knight',
  'Bane / Arkham Origins',
  'Batman / Batman Ninja',
  'Raven / Rebirth',
  'Scorpion / Klassic',
]
// Anchor: Week 46 (Raven / Teen Titans) began 2026-03-26.
const CHALLENGE_ANCHOR = { week: 46, date: parse('2026-03-26') }

/* ---------- Phantom Zone (≈2 wks on / 2 wks off) ---------- */
export const PHANTOM_ZONE: { start: string; end: string }[] = [
  { start: '2025-05-08', end: '2025-05-22' },
  { start: '2025-06-05', end: '2025-06-19' },
  { start: '2025-07-03', end: '2025-07-17' },
  { start: '2025-07-31', end: '2025-08-14' },
  { start: '2025-08-28', end: '2025-09-11' },
  { start: '2025-09-25', end: '2025-10-09' },
  { start: '2025-10-23', end: '2025-11-06' },
  { start: '2025-11-20', end: '2025-12-04' },
  { start: '2025-12-18', end: '2026-01-01' },
  { start: '2026-01-15', end: '2026-01-29' },
  { start: '2026-02-12', end: '2026-02-26' },
  { start: '2026-03-12', end: '2026-03-26' },
  { start: '2026-04-09', end: '2026-04-23' },
  { start: '2026-05-07', end: '2026-05-21' },
  { start: '2026-06-04', end: '2026-06-18' },
  { start: '2026-07-02', end: '2026-07-16' },
  { start: '2026-07-30', end: '2026-08-13' },
  { start: '2026-08-27', end: '2026-09-10' },
  { start: '2026-09-24', end: '2026-10-08' },
  { start: '2026-10-29', end: '2026-11-05' },
  { start: '2026-11-19', end: '2026-12-03' },
  { start: '2026-12-17', end: '2026-12-31' },
]

/* ---------- Breakthrough rotation (12 sets) ---------- */
export const BREAKTHROUGH_SETS: { letter: string; chars: string[] }[] = [
  { letter: 'A', chars: ['Superman', 'Raven', 'The Arkham Knight'] },
  { letter: 'B', chars: ['Harley Quinn', 'Killer Croc', 'Martian Manhunter'] },
  { letter: 'C', chars: ['Hawkgirl', 'Green Lantern', 'Lobo'] },
  { letter: 'D', chars: ['Lex Luthor', 'Batman', 'Doomsday'] },
  { letter: 'E', chars: ['Bane', 'Killer Frost', 'Ares'] },
  { letter: 'F', chars: ['Sinestro', 'Green Arrow', 'Scorpion'] },
  { letter: 'G', chars: ['The Joker', 'Nightwing', 'Darkseid'] },
  { letter: 'H', chars: ['Zod', 'Aquaman', 'Shazam'] },
  { letter: 'I', chars: ['Catwoman', 'Deathstroke', 'Raven'] },
  { letter: 'J', chars: ['Cyborg', 'Batgirl', 'Black Adam'] },
  { letter: 'K', chars: ['Deadshot', 'Wonder Woman', 'Static'] },
  { letter: 'L', chars: ['Zatanna', 'Flash', 'Solomon Grundy'] },
]
// Anchor: Set B began 2026-03-27 (weekly rotation, projected).
const BT_ANCHOR = { index: 1, date: parse('2026-03-27') }

/* ---------- Online Battle special rewards ---------- */
export const BATTLE_REWARDS: string[] = [
  'Gauntlets of Azrael',
  'Superman / Blackest Night',
  'Cloak of Destiny',
  'The Flash / Blackest Night',
  'The Ibistick',
  'Brandished Ninjato',
  "Riddler's Staff",
  'The Joker / Unhinged Suicide Squad',
  'Overpowered 5-U-93-R Pill',
  'Aquaman / Flashpoint',
  'Heart of Darkness',
  'Batman Ninja Helmet',
  'Astro-Harness',
  'Quake Engine',
  'Gingold Soda',
  "Nekron's Scythe",
  'Claw of Horus',
  'Tantu Totem',
  "Scarecrow's Ventilator Mask",
  'Deadshot / Arkham Origins',
  'Mother Box',
  'Batgirl / Cassandra Cain',
  'Soultaker Sword',
  'The Flash / Metahuman',
  'The Flash / Reverse Flash',
  'Deathstroke / Flashpoint',
  'Militarized Batmobile',
  'Doomsday / Blackest Night',
  'Ares / Prime',
  "Master's Death Cart",
]
// Anchor: Week 15 (Gingold Soda) began 2026-03-25 (weekly).
const BATTLE_ANCHOR = { index: 14, date: parse('2026-03-25') }

/* ---------- Survivor gear order (per-player offset; order fixed) ---------- */
export const SURVIVOR_ORDER = [
  '4th World',
  'LexCorp',
  'League of Assassins',
  'Suicide Squad Companions',
]

/* ============================================================
   Status computation
   ============================================================ */

function rotIndex(anchorIndex: number, anchorDate: number, len: number, now: number) {
  const elapsed = Math.floor((now - anchorDate) / WEEK)
  return ((((anchorIndex + elapsed) % len) + len) % len)
}

export interface PhantomStatus {
  active: boolean
  daysLeft: number
  label: string
  range: { start: string; end: string } | null
}

export function phantomStatus(now: Date): PhantomStatus {
  const t = dayStartUTC(now)
  for (const r of PHANTOM_ZONE) {
    const s = parse(r.start)
    const e = parse(r.end)
    if (t >= s && t <= e) {
      return {
        active: true,
        daysLeft: Math.round((e - t) / DAY),
        label: 'Phantom Zone is LIVE',
        range: r,
      }
    }
  }
  // next upcoming
  for (const r of PHANTOM_ZONE) {
    const s = parse(r.start)
    if (s > t) {
      return {
        active: false,
        daysLeft: Math.round((s - t) / DAY),
        label: 'Phantom Zone returns',
        range: r,
      }
    }
  }
  return { active: false, daysLeft: 0, label: 'Phantom Zone — TBA', range: null }
}

export interface CycleStatus {
  weekNumber: number
  challenge: string
  challengeIndex: number
  phantom: PhantomStatus
  breakthrough: { letter: string; chars: string[] }
  battleReward: string
  battleIndex: number
  survivor: string[]
}

export function getCycleStatus(now: Date = new Date()): CycleStatus {
  const t = dayStartUTC(now)

  const ci = rotIndex(
    CHALLENGE_ANCHOR.week - 1,
    CHALLENGE_ANCHOR.date,
    WEEKLY_CHALLENGES.length,
    t,
  )
  const bi = rotIndex(BT_ANCHOR.index, BT_ANCHOR.date, BREAKTHROUGH_SETS.length, t)
  const ri = rotIndex(BATTLE_ANCHOR.index, BATTLE_ANCHOR.date, BATTLE_REWARDS.length, t)

  return {
    weekNumber: ci + 1,
    challenge: WEEKLY_CHALLENGES[ci],
    challengeIndex: ci,
    phantom: phantomStatus(now),
    breakthrough: BREAKTHROUGH_SETS[bi],
    battleReward: BATTLE_REWARDS[ri],
    battleIndex: ri,
    survivor: SURVIVOR_ORDER,
  }
}

export function formatRange(r: { start: string; end: string } | null): string {
  if (!r) return 'TBA'
  const fmt = (d: string) => {
    const [y, m, day] = d.split('-').map(Number)
    return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    })
  }
  return `${fmt(r.start)} – ${fmt(r.end)}`
}
