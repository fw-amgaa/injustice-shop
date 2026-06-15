import { createFileRoute, Link } from '@tanstack/react-router'
import * as React from 'react'
import { useCart } from '~/cart/CartContext'
import { formatPrice } from '~/data/catalog'
import { calcBonus } from '~/data/deals'

export const Route = createFileRoute('/checkout')({
  component: Checkout,
})

function Checkout() {
  const { detailed, subtotal, clear, count } = useCart()
  const bonus = calcBonus(subtotal)
  const [placed, setPlaced] = React.useState(false)
  const [orderId] = React.useState(
    () => 'IMM-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setPlaced(true)
    clear()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (placed) {
    return (
      <div className="mx-auto grain-warm relative max-w-2xl px-4 pb-32 pt-36 text-center sm:px-6">
        <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full border-2 border-gold text-4xl text-gold glow-gold animate-stamp">
          ⚒
        </div>
        <p className="kicker-forge">Order Forged</p>
        <h1 className="mt-2 font-engrave text-5xl font-black text-bone">
          The smiths are <span className="text-molten">working</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ash">
          Order <span className="font-mono text-brass">{orderId}</span> is in the
          forge. Watch your email — reply with your in-game ID and requested
          items, and we’ll hand-deliver within minutes.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/shop" className="btn-forge-gold">
            Forge More
          </Link>
          <Link to="/" className="btn-forge">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  if (count === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-32 pt-36 text-center sm:px-6">
        <h1 className="font-engrave text-4xl font-extrabold text-bone">
          Nothing to forge
        </h1>
        <p className="mt-3 font-mono text-sm text-muted">
          Your cart is empty.
        </p>
        <Link to="/shop" className="btn-forge-gold mt-6 inline-flex">
          Enter the Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <p className="kicker-forge mb-2">Final Strike</p>
      <h1 className="font-engrave text-5xl font-extrabold text-bone">Checkout</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* form */}
        <form onSubmit={submit} className="space-y-6">
          <Fieldset legend="Contact">
            <Field label="Email" type="email" placeholder="you@email.com" required />
            <Field label="In-Game ID / Name" placeholder="Your Injustice account" required />
          </Fieldset>

          <Fieldset legend="Platform">
            <div className="flex flex-wrap gap-2">
              {['iOS', 'Android', 'Other'].map((p, i) => (
                <label
                  key={p}
                  className="flex cursor-pointer items-center gap-2 rounded-sm border border-ash-iron/70 px-4 py-2 font-mono text-xs text-ash transition-colors has-[:checked]:border-gold has-[:checked]:text-bone"
                >
                  <input
                    type="radio"
                    name="platform"
                    defaultChecked={i === 0}
                    className="accent-[#e8b33d]"
                  />
                  {p}
                </label>
              ))}
            </div>
          </Fieldset>

          <Fieldset legend="Payment (demo — not charged)">
            <Field label="Card Number" placeholder="4242 4242 4242 4242" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Expiry" placeholder="MM / YY" />
              <Field label="CVC" placeholder="123" />
            </div>
          </Fieldset>

          <button type="submit" className="btn-forge-gold w-full">
            Place Order · {formatPrice(subtotal)}
          </button>
          <p className="text-center font-mono text-[0.6rem] text-muted">
            Front-end demo — no real payment is processed.
          </p>
        </form>

        {/* summary */}
        <aside className="forge-plate h-fit p-6">
          <h2 className="font-engrave text-lg font-bold text-bone">
            {count} item{count === 1 ? '' : 's'}
          </h2>
          <div className="mt-4 space-y-3">
            {detailed.map((line) => (
              <div key={line.id} className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-sm border border-ash-iron bg-forge-black">
                  {line.product.image ? (
                    <img
                      src={line.product.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-engrave text-xl text-gold">
                      {line.product.emblem}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-engrave text-sm text-parchment">
                    {line.product.name}
                  </div>
                  <div className="font-mono text-[0.6rem] text-muted">
                    ×{line.qty}
                  </div>
                </div>
                <span className="font-mono text-xs text-parchment">
                  {formatPrice(line.lineTotal)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2 border-t border-ash-iron/40 pt-4 font-mono text-sm">
            <div className="flex justify-between text-ash">
              <span>Subtotal</span>
              <span className="text-parchment">{formatPrice(subtotal)}</span>
            </div>
            {bonus.bonus > 0 && (
              <div className="flex justify-between">
                <span className="text-brass">{bonus.tier}</span>
                <span className="font-bold text-gold">+${bonus.bonus}</span>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-ash-iron/40 pt-3">
              <span className="font-engrave text-base text-bone">Total</span>
              <span className="font-engrave text-2xl font-black text-molten">
                {formatPrice(subtotal)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Fieldset({
  legend,
  children,
}: {
  legend: string
  children: React.ReactNode
}) {
  return (
    <fieldset className="forge-plate space-y-4 p-5">
      <legend className="px-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-brass">
        {legend}
      </legend>
      {children}
    </fieldset>
  )
}

function Field({
  label,
  type = 'text',
  placeholder,
  required,
}: {
  label: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-wide text-ash">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-sm border border-ash-iron/70 bg-forge-black/50 px-3 py-2.5 font-mono text-sm text-bone placeholder:text-muted focus:border-gold focus:outline-none"
      />
    </label>
  )
}
