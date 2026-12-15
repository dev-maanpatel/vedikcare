const SACHET = '/assets/product/sachet-front.webp'

// Sends a small sachet from the button that was pressed to the cart icon in the header.
export function flyToCart(fromElement) {
  if (!fromElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = document.querySelector('[data-cart-target]')
  if (!target || typeof Element.prototype.animate !== 'function') return

  const from = fromElement.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const image = document.createElement('img')
  image.src = SACHET
  image.alt = ''
  image.className = 'fly-sachet'
  image.style.left = `${from.left + from.width / 2 - 18}px`
  image.style.top = `${from.top + from.height / 2 - 26}px`
  document.body.appendChild(image)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const flight = image.animate(
    [
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 70}px) scale(0.9) rotate(-14deg)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.3) rotate(-24deg)`, opacity: 0.2 },
    ],
    { duration: 780, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' },
  )
  flight.onfinish = () => {
    image.remove()
    target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' })
  }
}
