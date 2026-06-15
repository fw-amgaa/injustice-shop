import { createFileRoute } from '@tanstack/react-router'
import * as React from 'react'
import { ProductCard } from '~/components/ProductCard'
import {
  ALL_NORM,
  CATEGORY_META,
  RARITY_META,
  type Category,
  type Rarity,
} from '~/data/catalog'

export const Route = createFileRoute('/shop')({
  component: Shop,
})

type CatFilter = 'all' | Category
type Sort = 'featured' | 'price-asc' | 'price-desc'

const CATS: { key: CatFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'cards', label: 'Cards' },
  { key: 'currency', label: 'Currency' },
  { key: 'gear', label: 'Gear' },
]

const RARITIES: Rarity[] = ['bronze', 'silver', 'gold', 'platinum', 'diamond']

function Shop() {
  const [cat, setCat] = React.useState<CatFilter>('all')
  const [rarity, setRarity] = React.useState<Rarity | 'all'>('all')
  const [sort, setSort] = React.useState<Sort>('featured')
  const [q, setQ] = React.useState('')

  // initial category from hash (e.g. /shop#gear)
  React.useEffect(() => {
    const h = window.location.hash.replace('#', '')
    if (h === 'cards' || h === 'currency' || h === 'gear') setCat(h)
  }, [])

  const items = React.useMemo(() => {
    let list = ALL_NORM.slice()
    if (cat !== 'all') list = list.filter((p) => p.category === cat)
    if (rarity !== 'all') list = list.filter((p) => p.rarity === rarity)
    if (q.trim()) {
      const t = q.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(t) || p.sub.toLowerCase().includes(t),
      )
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [cat, rarity, sort, q])

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      {/* header */}
      <div className="mb-8">
        <p className="kicker-forge mb-2">The Armory</p>
        <h1 className="font-engrave text-5xl font-extrabold text-bone">
          Shop the <span className="text-molten">Forge</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm text-ash">
          {cat === 'all' ? 'Every item in the smithy.' : CATEGORY_META[cat].tagline}
        </p>
      </div>

      {/* controls */}
      <div className="mb-8 flex flex-col gap-4 border-y border-ash-iron/40 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`rounded-sm px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                cat === c.key
                  ? 'bg-gradient-to-r from-bronze to-gold text-forge-black'
                  : 'border border-ash-iron/70 text-ash hover:text-bone'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the forge…"
            className="w-44 rounded-sm border border-ash-iron/70 bg-forge-black/50 px-3 py-1.5 font-mono text-xs text-bone placeholder:text-muted focus:border-gold focus:outline-none"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-sm border border-ash-iron/70 bg-forge-black/50 px-3 py-1.5 font-mono text-xs text-bone focus:border-gold focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price ↑</option>
            <option value="price-desc">Price ↓</option>
          </select>
        </div>
      </div>

      {/* rarity chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Chip active={rarity === 'all'} onClick={() => setRarity('all')}>
          All rarities
        </Chip>
        {RARITIES.map((r) => (
          <Chip
            key={r}
            active={rarity === r}
            onClick={() => setRarity(r)}
            color={RARITY_META[r].color}
          >
            {RARITY_META[r].label}
          </Chip>
        ))}
      </div>

      {/* grid */}
      {items.length === 0 ? (
        <p className="py-20 text-center font-mono text-sm text-muted">
          No items match — try clearing a filter.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
      <p className="mt-6 font-mono text-[0.65rem] text-muted">
        {items.length} item{items.length === 1 ? '' : 's'}
      </p>
    </div>
  )
}

function Chip({
  active,
  onClick,
  color,
  children,
}: {
  active: boolean
  onClick: () => void
  color?: string
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wide transition-colors ${
        active
          ? 'border-gold text-bone'
          : 'border-ash-iron/60 text-ash hover:text-bone'
      }`}
    >
      {color && (
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: color }}
        />
      )}
      {children}
    </button>
  )
}
