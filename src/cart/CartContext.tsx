import * as React from 'react'
import { getProduct, type NormProduct } from '~/data/catalog'

export interface CartLine {
  id: string
  qty: number
}

export interface CartLineDetailed extends CartLine {
  product: NormProduct
  lineTotal: number
}

interface CartCtx {
  lines: CartLine[]
  detailed: CartLineDetailed[]
  count: number
  subtotal: number
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  isOpen: boolean
  open: () => void
  close: () => void
  /** id of the most recently added product (drives a flash/toast). */
  lastAdded: string | null
}

const Ctx = React.createContext<CartCtx | null>(null)
const STORAGE_KEY = 'imm-cart-v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([])
  const [isOpen, setIsOpen] = React.useState(false)
  const [lastAdded, setLastAdded] = React.useState<string | null>(null)
  const hydrated = React.useRef(false)

  // Load once on mount (client only)
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setLines(JSON.parse(raw))
    } catch {
      /* ignore */
    }
    hydrated.current = true
  }, [])

  // Persist on change (after initial load)
  React.useEffect(() => {
    if (!hydrated.current) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* ignore */
    }
  }, [lines])

  const add = React.useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (found) {
        return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l))
      }
      return [...prev, { id, qty }]
    })
    setLastAdded(id)
    setIsOpen(true)
    window.setTimeout(() => setLastAdded(null), 1600)
  }, [])

  const setQty = React.useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
    )
  }, [])

  const remove = React.useCallback(
    (id: string) => setLines((prev) => prev.filter((l) => l.id !== id)),
    [],
  )
  const clear = React.useCallback(() => setLines([]), [])

  const detailed = React.useMemo<CartLineDetailed[]>(() => {
    return lines
      .map((l) => {
        const product = getProduct(l.id)
        if (!product) return null
        return { ...l, product, lineTotal: product.price * l.qty }
      })
      .filter((x): x is CartLineDetailed => Boolean(x))
  }, [lines])

  const count = React.useMemo(
    () => lines.reduce((n, l) => n + l.qty, 0),
    [lines],
  )
  const subtotal = React.useMemo(
    () => detailed.reduce((s, l) => s + l.lineTotal, 0),
    [detailed],
  )

  const value: CartCtx = {
    lines,
    detailed,
    count,
    subtotal,
    add,
    setQty,
    remove,
    clear,
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    lastAdded,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart(): CartCtx {
  const ctx = React.useContext(Ctx)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
