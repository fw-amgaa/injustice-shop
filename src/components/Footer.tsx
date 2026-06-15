import { Link } from '@tanstack/react-router'

const COLS = [
  {
    title: 'Shop',
    links: [
      { label: 'Character Cards', to: '/shop', hash: 'cards' },
      { label: 'Currency', to: '/shop', hash: 'currency' },
      { label: 'Gear & Sets', to: '/shop', hash: 'gear' },
      { label: 'Bonus Deals', to: '/', hash: 'deals' },
    ],
  },
  {
    title: 'The Cycle',
    links: [
      { label: 'This Week', to: '/cycle', hash: undefined },
      { label: 'Weekly Challenge', to: '/cycle', hash: undefined },
      { label: 'Phantom Zone', to: '/cycle', hash: undefined },
      { label: 'Breakthrough', to: '/cycle', hash: undefined },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'How Delivery Works', to: '/', hash: undefined },
      { label: 'Track an Order', to: '/', hash: undefined },
      { label: 'FAQ', to: '/', hash: undefined },
      { label: 'Contact', to: '/', hash: undefined },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-ash-iron/50">
      <div className="molten-line animate-molten" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* brand */}
          <div>
            <div className="font-engrave text-2xl font-extrabold tracking-[0.12em] text-bone">
              INJUSTICE
            </div>
            <div className="font-mono text-[0.65rem] tracking-[0.4em] text-brass">
              MOBILE&nbsp;MODS
            </div>
            <p className="mt-4 max-w-xs text-sm text-ash">
              The divine smithy for Injustice: Gods Among Us Mobile. Cards,
              currency & gear — forged to order, delivered fast.
            </p>
            <div className="mt-5 flex gap-2">
              {['Discord', 'Reddit', 'YouTube'].map((s) => (
                <span
                  key={s}
                  className="grid h-9 w-9 place-items-center rounded-sm border border-ash-iron/70 font-mono text-[0.6rem] text-ash transition-colors hover:border-gold hover:text-bone"
                >
                  {s[0]}
                </span>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-brass">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      hash={l.hash}
                      className="text-sm text-ash transition-colors hover:text-bone"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ash-iron/40 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.65rem] text-muted">
            © 2026 Injustice Mobile Mods. Fan-made storefront — not affiliated
            with or endorsed by NetherRealm or Warner Bros.
          </p>
          <p className="font-mono text-[0.65rem] text-muted">
            Forged with fire & code.
          </p>
        </div>
      </div>
    </footer>
  )
}
