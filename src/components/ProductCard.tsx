import { Link } from '@tanstack/react-router'
import * as React from 'react'
import {
  RARITY_META,
  TONE_HEX,
  formatPrice,
  type NormProduct,
} from '~/data/catalog'
import { useCart } from '~/cart/CartContext'

/* Reusable forged-plate product card for every grid. */
export function ProductCard({ product }: { product: NormProduct }) {
  const { add } = useCart()
  const meta = RARITY_META[product.rarity]

  const onAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    add(product.id)
  }

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="group forge-plate relative flex flex-col p-3 transition-transform duration-300 hover:-translate-y-1"
    >
      {/* heat edge on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* corner rivets */}
      <span className="rivet absolute left-2 top-2 z-10" />
      <span className="rivet absolute right-2 top-2 z-10" />

      {product.isNew && (
        <div className="absolute -left-1 top-5 z-20 bg-gradient-to-r from-ember to-orange px-2.5 py-0.5 font-mono text-[0.55rem] font-bold uppercase tracking-[0.18em] text-forge-black shadow-[0_0_14px_rgba(242,100,27,0.6)]">
          New
        </div>
      )}

      {/* visual: art window OR forged emblem */}
      <div className="relative mx-0.5 mt-0.5 overflow-hidden rounded-sm border border-ash-iron">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            draggable={false}
          />
        ) : (
          <EmblemTile product={product} />
        )}
        {/* rarity stamp */}
        <div
          className="proof-stamp absolute right-2 top-2 h-10 w-10 text-[0.42rem] uppercase"
          style={{ borderColor: meta.color, color: meta.color }}
        >
          {meta.label.slice(0, 4)}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forge-black/60 via-transparent to-transparent" />
      </div>

      {/* nameplate */}
      <div className="nameplate mx-0.5 mt-3 px-3 py-2">
        <div className="truncate font-mono text-[0.58rem] uppercase tracking-[0.2em] text-ash">
          {product.sub}
        </div>
        <div className="truncate bronze-leaf font-engrave text-lg font-bold">
          {product.name}
        </div>
      </div>

      {/* price + add */}
      <div className="mx-0.5 mt-3 flex items-center justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="gold-leaf font-engrave text-lg font-bold">
            {formatPrice(product.price)}
          </span>
          {product.compareAt && (
            <span className="font-mono text-[0.65rem] text-muted line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="btn-forge px-3.5 py-1.5 text-[0.7rem] active:translate-y-0.5"
          aria-label={`Add ${product.name} to cart`}
        >
          Forge
        </button>
      </div>
    </Link>
  )
}

function EmblemTile({ product }: { product: NormProduct }) {
  const hex = product.tone ? TONE_HEX[product.tone] : '#e8b33d'
  return (
    <div className="tex-damascus relative grid aspect-square w-full place-items-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,0,0,0)_40%,rgba(0,0,0,0.55))]" />
      <div
        className="relative grid h-24 w-24 place-items-center rounded-full border-2"
        style={{
          borderColor: hex,
          boxShadow: `0 0 36px -10px ${hex}, inset 0 0 24px -10px ${hex}`,
          background:
            'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.06), transparent 60%)',
        }}
      >
        <span
          className="font-engrave text-4xl font-black"
          style={{ color: hex, textShadow: `0 0 18px ${hex}80` }}
        >
          {product.emblem}
        </span>
      </div>
    </div>
  )
}
