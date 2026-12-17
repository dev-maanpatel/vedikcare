import { useCallback, useEffect, useRef, useState } from 'react'
import { gallerySlides } from '../../data/product'
import { heroPoints, wallIngredients } from '../../data/content'
import { useEscape } from '../../hooks/useEscape'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import Icon from '../ui/Icon'

const SWIPE_DISTANCE = 45
const ZOOM = 2.5
const photos = gallerySlides.filter((slide) => slide.kind === 'image')

function IngredientWall() {
  return (
    <div className="slide-wall">
      <p className="eyebrow">What’s inside</p>
      <ul>
        {wallIngredients.map((src) => (
          <li key={src}>
            <img src={src} alt="" width="180" height="180" loading="lazy" />
          </li>
        ))}
      </ul>
      <p>Pea protein · Monk fruit · Pumpkin seed · Fenugreek · Moringa · Vijaysar</p>
    </div>
  )
}

function FactsCard() {
  return (
    <div className="slide-facts">
      <p className="eyebrow">Per 36 g sachet</p>
      <ul>
        {heroPoints.map((point) => (
          <li key={point.label}>
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Mouse users get a magnifier that follows the pointer; a click opens the full-screen view.
function Slide({ slide, active, onZoom }) {
  const [lens, setLens] = useState(null)
  if (slide.kind === 'ingredients') return <IngredientWall />
  if (slide.kind === 'facts') return <FactsCard />

  const move = (event) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    setLens(`${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`)
  }

  return (
    <button
      type="button"
      className={`slide-photo ${slide.wide ? 'slide-photo--wide' : ''} ${lens ? 'is-magnified' : ''}`}
      onClick={() => onZoom(slide)}
      onPointerMove={move}
      onPointerLeave={() => setLens(null)}
      tabIndex={active ? 0 : -1}
      aria-label={`Enlarge image: ${slide.alt}`}
    >
      <img
        src={slide.src}
        srcSet={slide.srcSet}
        sizes={slide.srcSet ? '(min-width: 900px) 46vw, 92vw' : undefined}
        alt={slide.alt}
        width={slide.wide ? 720 : 620}
        height={slide.wide ? 405 : 908}
        decoding="async"
        style={lens ? { transformOrigin: lens } : undefined}
      />
      <span className="slide-photo__zoom" aria-hidden="true">
        <Icon name="zoom" size={18} />
      </span>
    </button>
  )
}

// Full-screen photo viewer: arrows or swipe to change photo, tap to zoom in, drag to look around.
function Lightbox({ startId, onClose }) {
  const [index, setIndex] = useState(() => Math.max(0, photos.findIndex((photo) => photo.id === startId)))
  const [zoomed, setZoomed] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const drag = useRef(null)
  const closeButton = useRef(null)
  const photo = photos[index]

  const go = useCallback((step) => {
    setIndex((current) => (current + step + photos.length) % photos.length)
    setZoomed(false)
    setPan({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    const previous = document.activeElement
    closeButton.current?.focus()
    const onKey = (event) => {
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previous?.focus?.({ preventScroll: true })
    }
  }, [go])

  // Keep the zoomed photo covering the frame: you can pan to its edges, not past them.
  const limit = (value, size) => {
    const max = (size * (ZOOM - 1)) / 2
    return Math.max(-max, Math.min(max, value))
  }

  const onPointerDown = (event) => {
    drag.current = { x: event.clientX, y: event.clientY, pan, moved: false }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const onPointerMove = (event) => {
    const start = drag.current
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) + Math.abs(dy) > 6) start.moved = true
    if (zoomed) {
      const box = event.currentTarget.getBoundingClientRect()
      setPan({ x: limit(start.pan.x + dx, box.width), y: limit(start.pan.y + dy, box.height) })
    }
  }

  const onPointerUp = (event) => {
    const start = drag.current
    drag.current = null
    if (!start) return
    const dx = event.clientX - start.x
    if (!zoomed && Math.abs(dx) > SWIPE_DISTANCE) {
      go(dx < 0 ? 1 : -1)
      return
    }
    if (start.moved) return
    if (zoomed) {
      setZoomed(false)
      setPan({ x: 0, y: 0 })
      return
    }
    // Zoom in towards the point that was tapped.
    const box = event.currentTarget.getBoundingClientRect()
    const x = (box.width / 2 - (event.clientX - box.left)) * (ZOOM - 1)
    const y = (box.height / 2 - (event.clientY - box.top)) * (ZOOM - 1)
    setZoomed(true)
    setPan({ x: limit(x, box.width), y: limit(y, box.height) })
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Product photos, ${index + 1} of ${photos.length}`}>
      <button type="button" className="lightbox__backdrop" tabIndex={-1} aria-label="Close photos" onClick={onClose} />
      <div className="lightbox__bar">
        <span className="lightbox__count">
          {index + 1} / {photos.length}
        </span>
        <span className="lightbox__hint">{zoomed ? 'Drag to look around · tap to zoom out' : 'Tap the photo to zoom'}</span>
        <button ref={closeButton} type="button" className="icon-button lightbox__close" aria-label="Close photos" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>

      <div
        className={`lightbox__frame ${zoomed ? 'is-zoomed' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        <img
          key={photo.id}
          src={photo.zoomSrc ?? photo.src}
          alt={photo.alt}
          draggable="false"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomed ? ZOOM : 1})` }}
        />
      </div>

      {photos.length > 1 && (
        <>
          <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous photo">
            <Icon name="left" size={22} />
          </button>
          <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next photo">
            <Icon name="right" size={22} />
          </button>
        </>
      )}
      <p className="lightbox__caption">{photo.alt}</p>
    </div>
  )
}

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(null)
  const touchStart = useRef(null)
  const thumbs = useRef(null)
  const total = gallerySlides.length

  const go = useCallback((next) => setIndex((next + total) % total), [total])
  const closeZoom = useCallback(() => setZoomed(null), [])

  useLockBodyScroll(Boolean(zoomed))
  useEscape(Boolean(zoomed), closeZoom)

  // Keep the active thumbnail in view without scrolling the page.
  useEffect(() => {
    const list = thumbs.current
    const item = list?.children[index]
    if (!item) return
    const left = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2
    list.scrollTo({ left, behavior: 'smooth' })
  }, [index])

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX
  }
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(distance) > SWIPE_DISTANCE) go(index + (distance < 0 ? 1 : -1))
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') go(index - 1)
    if (event.key === 'ArrowRight') go(index + 1)
  }

  return (
    <div className="gallery" aria-roledescription="carousel" aria-label="Product images" onKeyDown={onKeyDown}>
      <div className="gallery__stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="gallery__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {gallerySlides.map((slide, slideIndex) => (
            <div className="gallery__slide" key={slide.id} aria-hidden={slideIndex !== index} role="group" aria-roledescription="slide" aria-label={`${slideIndex + 1} of ${total}`}>
              <Slide slide={slide} active={slideIndex === index} onZoom={setZoomed} />
            </div>
          ))}
        </div>

        <span className="gallery__badge">20% OFF</span>
        <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => go(index - 1)} aria-label="Previous image">
          <Icon name="left" size={20} />
        </button>
        <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => go(index + 1)} aria-label="Next image">
          <Icon name="right" size={20} />
        </button>
        <span className="gallery__count" aria-live="polite">
          {index + 1} / {total}
        </span>
      </div>

      <ul className="gallery__thumbs" aria-label="Choose image" ref={thumbs}>
        {gallerySlides.map((slide, slideIndex) => (
          <li key={slide.id}>
            <button
              type="button"
              className={slideIndex === index ? 'is-active' : ''}
              onClick={() => setIndex(slideIndex)}
              aria-label={`Show image ${slideIndex + 1}: ${slide.alt}`}
              aria-current={slideIndex === index}
            >
              {slide.thumb ? <img src={slide.thumb} alt="" width="72" height="72" loading="lazy" /> : <span>24g</span>}
            </button>
          </li>
        ))}
      </ul>

      {zoomed && <Lightbox startId={zoomed.id} onClose={closeZoom} />}
    </div>
  )
}
