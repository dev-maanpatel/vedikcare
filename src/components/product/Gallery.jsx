import { useCallback, useRef, useState } from 'react'
import { gallerySlides } from '../../data/product'
import { heroPoints, wallIngredients } from '../../data/content'
import { useEscape } from '../../hooks/useEscape'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import Icon from '../ui/Icon'

const SWIPE_DISTANCE = 45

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

function Slide({ slide, onZoom }) {
  if (slide.kind === 'ingredients') return <IngredientWall />
  if (slide.kind === 'facts') return <FactsCard />
  return (
    <button type="button" className="slide-photo" onClick={() => onZoom(slide)} aria-label={`Enlarge image: ${slide.alt}`}>
      <img src={slide.src} alt={slide.alt} width="620" height="908" decoding="async" />
      <span className="slide-photo__zoom">
        <Icon name="zoom" size={18} />
      </span>
    </button>
  )
}

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(null)
  const touchStart = useRef(null)
  const total = gallerySlides.length

  const go = useCallback((next) => setIndex((next + total) % total), [total])
  const closeZoom = useCallback(() => setZoomed(null), [])

  useLockBodyScroll(Boolean(zoomed))
  useEscape(Boolean(zoomed), closeZoom)

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX
  }
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(distance) > SWIPE_DISTANCE) go(index + (distance < 0 ? 1 : -1))
  }

  return (
    <div className="gallery" aria-roledescription="carousel" aria-label="Product images">
      <div className="gallery__stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="gallery__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {gallerySlides.map((slide, slideIndex) => (
            <div className="gallery__slide" key={slide.id} aria-hidden={slideIndex !== index} role="group" aria-label={`${slideIndex + 1} of ${total}`}>
              <Slide slide={slide} onZoom={setZoomed} />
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
        <span className="gallery__count" aria-hidden="true">
          {index + 1} / {total}
        </span>
      </div>

      <ul className="gallery__thumbs" aria-label="Choose image">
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

      {zoomed && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={zoomed.alt}>
          <button type="button" className="lightbox__backdrop" aria-label="Close image" onClick={closeZoom} />
          <img src={zoomed.src} alt={zoomed.alt} />
          <button type="button" className="icon-button lightbox__close" aria-label="Close image" onClick={closeZoom}>
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  )
}
