import { useEffect, useRef } from 'react'
import { ingredients, probiotic } from '../../data/content'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Everything that is really in the sachet: the eight ingredients and the probiotic.
const nodes = [...ingredients.map((item) => ({ name: item.name, image: item.image })), { name: probiotic.name, badge: probiotic.badge }]

const REVOLUTION_S = 42 // one full lap of the orbit, in seconds
const FLATTEN = 0.66 // the circle seen at an angle: 1 = flat circle, lower = more tilted

// The hero composition: the sachet in the centre, every ingredient travelling on its
// own along a tilted circular orbit. Each node's position is computed every frame, so
// nodes in front of the pack pass over it and nodes behind pass under it, growing and
// shrinking with depth. The pointer tilts the whole scene a little (parallax).
// Clicking an ingredient opens it in the "What's inside" section further down.
export default function IngredientOrbit() {
  const stage = useRef(null)
  const nodeRefs = useRef([])
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = stage.current
    if (!root) return undefined

    let width = root.offsetWidth
    let frame = 0
    let visible = true
    let last = performance.now()
    let angle = 0 // advances with time; slows to a stop while an ingredient is hovered
    let speed = 1
    let targetSpeed = 1
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const place = (time) => {
      const radiusX = width * 0.43
      const flatten = FLATTEN + pointer.y * 0.08
      nodeRefs.current.forEach((node, index) => {
        if (!node) return
        const a = angle + (index / nodes.length) * Math.PI * 2
        const depth = Math.sin(a) // +1 = nearest the viewer, -1 = furthest away
        const bob = reduced ? 0 : Math.sin(time / 900 + index * 1.7) * 5
        const x = Math.cos(a) * radiusX + pointer.x * depth * 14
        const y = Math.sin(a) * radiusX * flatten + bob
        const scale = 0.74 + (depth + 1) * 0.17
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`
        node.style.zIndex = depth > 0 ? 6 : 2
        node.style.setProperty('--depth', ((depth + 1) / 2).toFixed(3))
      })
      root.style.setProperty('--flatten', flatten.toFixed(3))
      root.style.setProperty('--px', pointer.x.toFixed(3))
      root.style.setProperty('--py', pointer.y.toFixed(3))
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      speed += (targetSpeed - speed) * Math.min(1, dt * 4)
      angle += ((Math.PI * 2) / REVOLUTION_S) * speed * dt
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 5)
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 5)
      place(now)
      frame = visible ? requestAnimationFrame(tick) : 0
    }

    const start = () => {
      if (reduced || frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    // Run only while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    observer.observe(root)

    const resize = new ResizeObserver(() => {
      width = root.offsetWidth
      place(performance.now())
    })
    resize.observe(root)

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return
      // The hero spotlight follows the pointer too.
      const area = scope.getBoundingClientRect()
      scope.style.setProperty('--mx', `${event.clientX - area.left}px`)
      scope.style.setProperty('--my', `${event.clientY - area.top}px`)
      const box = root.getBoundingClientRect()
      pointer.tx = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - 0.5) * 2))
      pointer.ty = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - 0.5) * 2))
    }
    const onLeave = () => {
      pointer.tx = 0
      pointer.ty = 0
    }
    const onOver = (event) => {
      targetSpeed = event.target.closest('.hero-orbit__node') ? 0 : 1
    }

    const scope = root.closest('.hero') ?? root
    if (!reduced) {
      scope.addEventListener('pointermove', onMove)
      scope.addEventListener('pointerleave', onLeave)
      root.addEventListener('pointerover', onOver)
    }
    place(performance.now())
    start()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      scope.removeEventListener('pointermove', onMove)
      scope.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerover', onOver)
    }
  }, [reduced])

  const openIngredient = (index) => {
    window.dispatchEvent(new CustomEvent('vedikcare:ingredient', { detail: index }))
    document.getElementById('ingredients')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="hero-orbit" ref={stage}>
      <span className="hero-orbit__glow" aria-hidden="true" />
      <span className="hero-orbit__ring" aria-hidden="true" />
      <span className="hero-orbit__ring hero-orbit__ring--wide" aria-hidden="true" />

      <div className="hero-orbit__product">
        <img src="/assets/product/sachet-front.webp" alt="VedikCare Protein Powder chocolate sachet, 24 g protein" width="620" height="908" fetchPriority="high" />
        <span className="hero-orbit__shadow" aria-hidden="true" />
      </div>

      <ul className="hero-orbit__nodes" aria-label="Ingredients in every sachet">
        {nodes.map((node, index) => (
          <li key={node.name} className="hero-orbit__slot">
            <button
              type="button"
              ref={(element) => {
                nodeRefs.current[index] = element
              }}
              className="hero-orbit__node"
              onClick={() => openIngredient(index)}
              aria-label={`${node.name}: see it in What’s inside`}
            >
              {node.image ? <img src={node.image} alt="" width="180" height="180" /> : <span className="hero-orbit__badge">
                  <strong>{node.badge}</strong>
                  <small>Probiotic</small>
                </span>}
              <span className="hero-orbit__label" aria-hidden="true">
                {node.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
