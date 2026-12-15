import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { product } from '../data/product'
import { clamp } from '../utils/format'
import { CartContext } from './CartContext'

const STORAGE_KEY = 'vedikcare-cart'

const readStoredQuantity = () => {
  try {
    const stored = Number(window.localStorage.getItem(STORAGE_KEY))
    return Number.isFinite(stored) ? clamp(Math.floor(stored), 0, product.maxQuantity) : 0
  } catch {
    return 0
  }
}

const reducer = (quantity, action) => {
  switch (action.type) {
    case 'add':
      return clamp(quantity + action.amount, 0, product.maxQuantity)
    case 'set':
      return clamp(action.amount, 0, product.maxQuantity)
    case 'clear':
      return 0
    default:
      return quantity
  }
}

// The store sells one product, so the cart is just a quantity of boxes.
export function CartProvider({ children }) {
  const [quantity, dispatch] = useReducer(reducer, 0, readStoredQuantity)
  const [open, setOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState(null)
  const quantityRef = useRef(quantity)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(quantity))
    } catch {
      // Storage can be blocked in private mode; the cart still works for this visit.
    }
    quantityRef.current = quantity
  }, [quantity])

  const add = useCallback((amount) => {
    dispatch({ type: 'add', amount })
    const next = clamp(quantityRef.current + amount, 0, product.maxQuantity)
    const added = next - quantityRef.current
    quantityRef.current = next
    setLastAdded({ amount: added, at: Date.now() })
  }, [])
  const dismissAdded = useCallback(() => setLastAdded(null), [])
  const setQuantity = useCallback((amount) => dispatch({ type: 'set', amount }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const openCart = useCallback(() => setOpen(true), [])
  const closeCart = useCallback(() => setOpen(false), [])

  const value = useMemo(
    () => ({
      quantity,
      subtotal: quantity * product.price,
      savings: quantity * (product.mrp - product.price),
      open,
      lastAdded,
      dismissAdded,
      add,
      setQuantity,
      clear,
      openCart,
      closeCart,
    }),
    [quantity, open, lastAdded, add, dismissAdded, setQuantity, clear, openCart, closeCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
