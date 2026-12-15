import { useCallback } from 'react'
import { paths } from '../router/paths'
import { useRouter } from '../router/useRouter'
import { flyToCart } from '../utils/flyToCart'
import { useCart } from './useCart'

// The two purchase actions every buy button shares.
export function usePurchase() {
  const { add } = useCart()
  const { navigate } = useRouter()

  const addToCart = useCallback(
    (amount = 1, event) => {
      add(amount)
      flyToCart(event?.currentTarget)
    },
    [add],
  )

  const buyNow = useCallback(
    (amount = 1) => {
      add(amount)
      navigate(paths.checkout)
    },
    [add, navigate],
  )

  return { addToCart, buyNow }
}
