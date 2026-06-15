import { createFileRoute, Link } from '@tanstack/react-router'
import { useCart } from '~/cart/CartContext'
import { formatPrice } from '~/data/catalog'
import { calcBonus } from '~/data/deals'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { detailed, subtotal, setQty, remove, count, clear } = useCart()
  const bonus = calcBonus(subtotal)

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <p className="kicker-forge mb-2">The Armory Cart</p>
      <h1 className="font-engrave text-5xl font-extrabold text-bone">
        Your <span className="text-molten">Loadout</span>
      </h1>

      {detailed.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full border border-ash-iron text-4xl text-bronze">
            ⚒
          </div>
          <p className="font-engrave text-2xl text-bone">The forge is cold</p>
          <p className="font-mono text-xs text-muted">
            Nothing in your loadout yet.
          </p>
          <Link to="/shop" className="btn-forge-gold mt-2">
            Enter the Shop
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* lines */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wide text-ash">
                {count} item{count === 1 ? '' : 's'}
              </span>
              <button
                onClick={clear}
                className="font-mono text-[0.65rem] uppercase tracking-wide text-muted transition-colors hover:text-ember"
              >
                Clear all
              </button>
            </div>
            {detailed.map((line) => (
              <div
                key={line.id}
                className="forge-plate flex items-center gap-4 p-3"
              >
                <Link
                  to="/product/$id"
                  params={{ id: line.id }}
                  className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-sm border border-ash-iron bg-forge-black"
                >
                  {line.product.image ? (
                    <img
                      src={line.product.image}
                      alt={line.product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-engrave text-3xl text-gold">
                      {line.product.emblem}
                    </span>
                  )}
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    to="/product/$id"
                    params={{ id: line.id }}
                    className="truncate font-engrave text-lg font-bold text-parchment hover:text-bone"
                  >
                    {line.product.name}
                  </Link>
                  <div className="truncate font-mono text-[0.6rem] uppercase tracking-wide text-muted">
                    {line.product.sub}
                  </div>
                  <div className="mt-2 flex items-center rounded-sm border border-ash-iron/70 w-fit">
                    <button
                      onClick={() => setQty(line.id, line.qty - 1)}
                      className="grid h-7 w-7 place-items-center text-ash hover:text-bone"
                    >
                      −
                    </button>
                    <span className="w-7 text-center font-mono text-xs text-parchment">
                      {line.qty}
                    </span>
                    <button
                      onClick={() => setQty(line.id, line.qty + 1)}
                      className="grid h-7 w-7 place-items-center text-ash hover:text-bone"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-engrave text-lg font-bold gold-leaf">
                    {formatPrice(line.lineTotal)}
                  </div>
                  <button
                    onClick={() => remove(line.id)}
                    className="mt-1 font-mono text-[0.6rem] uppercase text-muted hover:text-ember"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* summary */}
          <aside className="forge-plate tex-hammered h-fit p-6">
            <h2 className="font-engrave text-xl font-bold text-bone">
              Order Summary
            </h2>
            <div className="mt-4 space-y-2 font-mono text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              {bonus.bonus > 0 && (
                <Row
                  label={bonus.tier}
                  value={`+$${bonus.bonus}`}
                  accent
                />
              )}
            </div>
            {bonus.next && (
              <p className="mt-3 rounded-sm border border-bronze-deep/50 bg-gold/5 px-3 py-2 text-center font-mono text-[0.65rem] text-muted">
                Spend {formatPrice(Math.max(0, bonus.next.at - subtotal))} more →{' '}
                <span className="text-brass">{bonus.next.gain}</span>
              </p>
            )}
            <div className="mt-4 flex items-baseline justify-between border-t border-ash-iron/40 pt-4">
              <span className="font-engrave text-lg text-bone">Total value</span>
              <span className="font-engrave text-3xl font-black text-molten">
                {formatPrice(subtotal + bonus.bonus)}
              </span>
            </div>
            <Link to="/checkout" className="btn-forge-gold mt-5 w-full">
              Forge the Order
            </Link>
            <Link
              to="/shop"
              className="mt-3 block text-center font-mono text-[0.65rem] uppercase tracking-wide text-ash hover:text-bone"
            >
              ← Keep shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}

function Row({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-ash">{label}</span>
      <span className={accent ? 'font-bold text-gold' : 'text-parchment'}>
        {value}
      </span>
    </div>
  )
}
