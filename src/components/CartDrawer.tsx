import { Link } from '@tanstack/react-router'
import { useCart } from '~/cart/CartContext'
import { formatPrice } from '~/data/catalog'
import { calcBonus } from '~/data/deals'

export function CartDrawer() {
  const { isOpen, close, detailed, subtotal, setQty, remove, count } = useCart()
  const bonus = calcBonus(subtotal)

  return (
    <>
      {/* scrim */}
      <div
        onClick={close}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[60] bg-forge-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* panel */}
      <aside
        className={`glass-strong fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-ash-iron/60 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Cart"
      >
        <div className="molten-line animate-molten" />
        <header className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="kicker-forge">The Armory Cart</p>
            <h2 className="font-engrave text-2xl font-bold text-bone">
              {count} {count === 1 ? 'Item' : 'Items'}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-sm border border-ash-iron/70 text-ash transition-colors hover:border-gold hover:text-bone"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {detailed.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full border border-ash-iron text-3xl text-bronze">
              ⚒
            </div>
            <p className="font-engrave text-xl text-bone">The forge is cold</p>
            <p className="font-mono text-xs text-muted">
              Add cards, currency or gear to begin.
            </p>
            <Link to="/shop" onClick={close} className="btn-forge-gold mt-2 text-xs">
              Enter the Shop
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-2">
              {detailed.map((line) => (
                <div
                  key={line.id}
                  className="forge-plate flex items-center gap-3 p-2.5"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-sm border border-ash-iron bg-forge-black">
                    {line.product.image ? (
                      <img
                        src={line.product.image}
                        alt={line.product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-engrave text-2xl text-gold">
                        {line.product.emblem}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-engrave text-sm font-bold text-parchment">
                      {line.product.name}
                    </div>
                    <div className="truncate font-mono text-[0.58rem] uppercase tracking-wide text-muted">
                      {line.product.sub}
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <Stepper
                        qty={line.qty}
                        onDec={() => setQty(line.id, line.qty - 1)}
                        onInc={() => setQty(line.id, line.qty + 1)}
                      />
                      <span className="gold-leaf font-engrave text-sm font-bold">
                        {formatPrice(line.lineTotal)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line.id)}
                    aria-label="Remove"
                    className="self-start text-muted transition-colors hover:text-ember"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <footer className="border-t border-ash-iron/50 px-5 py-4">
              {bonus.bonus > 0 ? (
                <div className="mb-3 flex items-center justify-between rounded-sm border border-bronze-deep/60 bg-gold/5 px-3 py-2">
                  <span className="font-mono text-[0.65rem] uppercase tracking-wide text-brass">
                    {bonus.tier}
                  </span>
                  <span className="font-engrave text-sm font-bold text-gold">
                    +${bonus.bonus} bonus
                  </span>
                </div>
              ) : (
                bonus.next && (
                  <p className="mb-3 text-center font-mono text-[0.65rem] text-muted">
                    Spend {formatPrice(bonus.next.at - subtotal)} more →{' '}
                    <span className="text-brass">{bonus.next.gain}</span>
                  </p>
                )
              )}
              <div className="mb-3 flex items-baseline justify-between">
                <span className="font-mono text-xs uppercase tracking-wide text-ash">
                  Subtotal
                </span>
                <span className="font-engrave text-2xl font-bold gold-leaf">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={close}
                className="btn-forge-gold w-full"
              >
                Forge the Order
              </Link>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}

function Stepper({
  qty,
  onDec,
  onInc,
}: {
  qty: number
  onDec: () => void
  onInc: () => void
}) {
  return (
    <div className="flex items-center rounded-sm border border-ash-iron/70">
      <button
        type="button"
        onClick={onDec}
        className="grid h-6 w-6 place-items-center text-ash transition-colors hover:text-bone"
        aria-label="Decrease"
      >
        −
      </button>
      <span className="w-6 text-center font-mono text-xs text-parchment">
        {qty}
      </span>
      <button
        type="button"
        onClick={onInc}
        className="grid h-6 w-6 place-items-center text-ash transition-colors hover:text-bone"
        aria-label="Increase"
      >
        +
      </button>
    </div>
  )
}
