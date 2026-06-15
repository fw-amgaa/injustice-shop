import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import * as React from 'react'
import {
  getProduct,
  getRawProduct,
  RARITY_META,
  TONE_HEX,
  formatPrice,
  formatStat,
  type NormProduct,
} from '~/data/catalog'
import { getSynergy } from '~/data/synergy'
import { ProductCard } from '~/components/ProductCard'
import { useCart } from '~/cart/CartContext'

export const Route = createFileRoute('/product/$id')({
  loader: ({ params }) => {
    const product = getProduct(params.id)
    if (!product) throw notFound()
    return { product }
  },
  component: ProductDetail,
})

function ProductDetail() {
  const { product } = Route.useLoaderData()
  const raw = getRawProduct(product.id)
  const meta = RARITY_META[product.rarity]
  const synergy = getSynergy(product.id)
  const { add, open } = useCart()
  const [qty, setQty] = React.useState(1)

  const isCard = raw?.category === 'cards'

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      {/* breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wide text-muted">
        <Link to="/" className="hover:text-bone">
          Forge
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-bone">
          Shop
        </Link>
        <span>/</span>
        <span className="text-brass">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* visual */}
        <div className="forge-plate relative p-4">
          <span className="rivet absolute left-3 top-3" />
          <span className="rivet absolute right-3 top-3" />
          <span className="rivet absolute bottom-3 left-3" />
          <span className="rivet absolute bottom-3 right-3" />
          <div className="relative overflow-hidden rounded-sm border border-ash-iron">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <EmblemBig product={product} />
            )}
            <div
              className="proof-stamp absolute right-4 top-4 h-16 w-16 text-[0.5rem] uppercase"
              style={{ borderColor: meta.color, color: meta.color }}
            >
              {meta.label}
            </div>
          </div>
        </div>

        {/* info */}
        <div>
          <p className="kicker-forge mb-3">{product.sub}</p>
          <h1 className="font-engrave text-5xl font-extrabold leading-none text-bone sm:text-6xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span
              className="rounded-sm px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-widest text-forge-black"
              style={{ background: meta.color }}
            >
              {meta.label}
            </span>
            {product.isNew && (
              <span className="rounded-sm bg-gradient-to-r from-ember to-orange px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-widest text-forge-black">
                New Forge
              </span>
            )}
          </div>

          {product.blurb && (
            <p className="mt-5 max-w-md text-base leading-relaxed text-bone/85">
              {product.blurb}
            </p>
          )}

          {/* card stats */}
          {isCard && raw && raw.category === 'cards' && (
            <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
              <StatBlock label="Power" value={formatStat(raw.power)} />
              <StatBlock label="Health" value={formatStat(raw.health)} />
              <StatBlock label="Star Level" value={raw.star.level} />
              <StatBlock label="Char Level" value={`${raw.charLevel}`} />
            </div>
          )}

          {/* price + buy */}
          <div className="mt-8 forge-plate tex-hammered flex flex-wrap items-center gap-5 p-5">
            <div className="flex items-baseline gap-2">
              <span className="font-engrave text-4xl font-black gold-leaf">
                {formatPrice(product.price)}
              </span>
              {product.compareAt && (
                <span className="font-mono text-sm text-muted line-through">
                  {formatPrice(product.compareAt)}
                </span>
              )}
            </div>

            <div className="flex items-center rounded-sm border border-ash-iron/70">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-9 w-9 place-items-center text-ash hover:text-bone"
                aria-label="Decrease"
              >
                −
              </button>
              <span className="w-8 text-center font-mono text-sm text-parchment">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="grid h-9 w-9 place-items-center text-ash hover:text-bone"
                aria-label="Increase"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                add(product.id, qty)
                open()
              }}
              className="btn-forge-gold flex-1"
            >
              Add to Cart
            </button>
          </div>

          <ul className="mt-5 space-y-1.5 font-mono text-[0.7rem] text-ash">
            <li>⚒ Hand-delivered to your in-game account</li>
            <li>⚡ Average delivery under 10 minutes</li>
            <li>✓ Stacks with active bonus deals</li>
          </ul>
        </div>
      </div>

      {/* synergy combos */}
      <section className="mt-20">
        <div className="mb-2 flex items-center gap-3">
          <span className="font-mono text-sm text-bronze">+</span>
          <span className="kicker-forge">Forged To Go Together</span>
        </div>
        <h2 className="font-engrave text-3xl font-extrabold text-bone">
          {synergy.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ash">{synergy.reason}</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {synergy.items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-ash-iron/70 bg-forge-black/50 px-4 py-3">
      <div className="font-mono text-[0.6rem] uppercase tracking-widest text-ash">
        {label}
      </div>
      <div className="font-engrave text-2xl font-bold text-bone">{value}</div>
    </div>
  )
}

function EmblemBig({ product }: { product: NormProduct }) {
  const hex = product.tone ? TONE_HEX[product.tone] : '#e8b33d'
  return (
    <div className="tex-damascus relative grid aspect-square w-full place-items-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_40%,rgba(0,0,0,0.6))]" />
      <div
        className="relative grid h-44 w-44 place-items-center rounded-full border-2"
        style={{
          borderColor: hex,
          boxShadow: `0 0 70px -16px ${hex}, inset 0 0 50px -16px ${hex}`,
        }}
      >
        <span
          className="font-engrave text-7xl font-black"
          style={{ color: hex, textShadow: `0 0 28px ${hex}80` }}
        >
          {product.emblem}
        </span>
      </div>
    </div>
  )
}
