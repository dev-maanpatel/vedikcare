// Scrolls to an element on the page; the sticky header's height is kept clear by scroll-padding-top.
export function scrollToId(id, smooth = true) {
  const target = id && document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
  return true
}
