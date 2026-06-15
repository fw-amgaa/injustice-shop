import { Link } from '@tanstack/react-router'
import * as React from 'react'
import { useCart } from '~/cart/CartContext'

const NAV: { label: string; to: string; hash?: string }[] = [
  { label: 'Shop', to: '/shop' },
  { label: 'Cards', to: '/shop', hash: 'cards' },
  { label: 'Currency', to: '/shop', hash: 'currency' },
  { label: 'Gear', to: '/shop', hash: 'gear' },
  { label: 'Deals', to: '/', hash: 'deals' },
  { label: 'Cycle', to: '/cycle' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const { count, open } = useCart()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-strong shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]'
          : 'bg-transparent'
      }`}
    >
      {/* Molten hairline when scrolled */}
      <div
        className={`h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-3">
          <BoltMark />
          <div className="leading-none">
            <div className="font-engrave text-lg font-bold tracking-[0.2em] text-bone sm:text-xl">
              INJUSTICE
            </div>
            <div className="font-mono text-[0.6rem] font-medium tracking-[0.42em] text-brass sm:text-[0.65rem]">
              MOBILE&nbsp;MODS
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={item.hash}
              className="group relative px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-ash transition-colors hover:text-bone"
            >
              {item.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-bronze to-gold transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search"
            className="grid h-10 w-10 place-items-center rounded-sm border border-ash-iron/70 text-ash transition-colors hover:border-gold hover:text-bone"
          >
            <SearchIcon />
          </button>

          <button
            type="button"
            aria-label="Cart"
            onClick={open}
            className="relative grid h-10 w-10 place-items-center rounded-sm border border-ash-iron/70 text-ash transition-colors hover:border-gold hover:text-bone"
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-br from-gold to-bronze px-1 font-mono text-[0.65rem] font-bold text-forge-black glow-gold">
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-sm border border-ash-iron/70 text-ash transition-colors hover:border-gold hover:text-bone lg:hidden"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <div
        className={`overflow-hidden border-t border-ash-iron/50 lg:hidden ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        } transition-[max-height] duration-300 ease-out`}
      >
        <nav className="glass-strong flex flex-col px-4 py-3">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={item.hash}
              onClick={() => setMenuOpen(false)}
              className="border-b border-ash-iron/40 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ash transition-colors last:border-0 hover:text-bone"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

/* --- Inline SVG marks (no extra deps) --- */

function BoltMark() {
  return (
    <span className="relative grid h-10 w-10 place-items-center">
      <span className="absolute inset-0 rounded-sm bg-gradient-to-br from-gold/25 to-ember/25 blur-md transition-opacity duration-300 group-hover:opacity-100" />
      <svg
        viewBox="0 0 24 24"
        className="relative h-9 w-9"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bolt" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0" stopColor="#f2d27a" />
            <stop offset="0.5" stopColor="#e8b33d" />
            <stop offset="1" stopColor="#a06a2c" />
          </linearGradient>
        </defs>
        <path
          d="M13 2 4 13.5h6.2L11 22l9-11.8h-6.4L13 2Z"
          fill="url(#bolt)"
          stroke="url(#bolt)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" strokeLinecap="round" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 4h2l2.4 12.4a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.78L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {open ? (
        <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
      )}
    </svg>
  )
}
