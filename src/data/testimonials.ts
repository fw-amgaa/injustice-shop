/* ============================================================
   Customer feedback seed — drives the (simulated) live wall.
   Built to be swappable for a real realtime source later.
   ============================================================ */

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
  item: string
  tone: 'gold' | 'ember' | 'patina' | 'steel'
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Marcus T.',
    location: 'Austin, TX',
    rating: 5,
    text: 'Flashpoint Batman showed up in 6 minutes. Tore through the challenge same night.',
    item: 'Flashpoint Batman',
    tone: 'gold',
  },
  {
    id: 't2',
    name: 'Priya R.',
    location: 'Manchester, UK',
    rating: 5,
    text: 'The first-purchase bonus is unreal — 5M credits maxed half my roster.',
    item: 'First Purchase Bonus',
    tone: 'ember',
  },
  {
    id: 't3',
    name: 'Diego M.',
    location: 'São Paulo, BR',
    rating: 5,
    text: 'Bought the 4th World survivor set, support actually walked me through equipping it.',
    item: '4th World Survivor Set',
    tone: 'patina',
  },
  {
    id: 't4',
    name: 'Aiko S.',
    location: 'Osaka, JP',
    rating: 5,
    text: 'Soultaker Sword + Arkham Knight combo is filthy. Delivery was basically instant.',
    item: 'Soultaker Sword',
    tone: 'steel',
  },
  {
    id: 't5',
    name: 'Cole B.',
    location: 'Toronto, CA',
    rating: 5,
    text: 'Stacked the $50 bonus three times. Math checks out, no nonsense.',
    item: 'Orders Over $50',
    tone: 'gold',
  },
  {
    id: 't6',
    name: 'Lena K.',
    location: 'Berlin, DE',
    rating: 5,
    text: 'Mother Box regen turned my online battles around completely. Worth every cent.',
    item: 'Mother Box',
    tone: 'ember',
  },
  {
    id: 't7',
    name: 'Sam W.',
    location: 'Sydney, AU',
    rating: 4,
    text: 'Great prices and the cycle tracker is genuinely useful for planning buys.',
    item: 'Power Credits',
    tone: 'patina',
  },
  {
    id: 't8',
    name: 'Tariq H.',
    location: 'Dubai, AE',
    rating: 5,
    text: 'Deathstroke Flashpoint crit build is exactly what they said it would be.',
    item: 'Flashpoint Deathstroke',
    tone: 'steel',
  },
  {
    id: 't9',
    name: 'Nora F.',
    location: 'Chicago, IL',
    rating: 5,
    text: 'Crystals delivered, premium pulls were stacked. Came back the next week.',
    item: 'Crystals',
    tone: 'gold',
  },
  {
    id: 't10',
    name: 'Yuki N.',
    location: 'Seoul, KR',
    rating: 5,
    text: 'Astro-Harness made my Darkseid unstoppable. Smoothest order I’ve done.',
    item: 'Astro-Harness',
    tone: 'ember',
  },
]

/** Names used to fake "X just ordered Y" purchase toasts. */
export const PURCHASE_PINGS: { name: string; place: string; item: string }[] = [
  { name: 'Someone', place: 'in Texas', item: 'Flashpoint Batman' },
  { name: 'A smith', place: 'in London', item: 'the First Purchase Bonus' },
  { name: 'Someone', place: 'in Tokyo', item: '2,500,000 Power Credits' },
  { name: 'A player', place: 'in Berlin', item: 'the Soultaker Sword' },
  { name: 'Someone', place: 'in Toronto', item: 'the 4th World Survivor Set' },
  { name: 'A smith', place: 'in Dubai', item: 'Mother Box' },
  { name: 'Someone', place: 'in Sydney', item: 'Arkham Knight Batman' },
  { name: 'A player', place: 'in Chicago', item: '2,500 Nth Metal' },
]
