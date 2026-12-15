import { lazy, Suspense, useEffect, useState } from 'react'
import { story, storyBenefits } from '../../data/content'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { supportsWebGL } from '../../utils/webgl'
import SceneBoundary from './SceneBoundary'

const Scene = lazy(() => import('./Scene'))

function StaticPack() {
  return (
    <div className="story__flat">
      <img src="/assets/product/sachet-front.webp" alt="VedikCare Protein Powder chocolate sachet, 36 g" width="620" height="908" loading="lazy" />
      <img src="/assets/hero/glass-shake.webp" alt="A glass of VedikCare chocolate protein shake" width="416" height="915" loading="lazy" />
    </div>
  )
}

// A tall section whose sticky 3D scene follows the scroll: tear, pour, shake.
export default function ShakeStory() {
  const { sectionRef, progressRef } = useScrollProgress()
  const reduced = useReducedMotion()
  const [chapter, setChapter] = useState(0)
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const canRender = !reduced && supportsWebGL()

  // Only the 3D version has the tall scroll section; the flat fallback has no ref.
  useEffect(() => {
    const node = sectionRef.current
    if (!node || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '200px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [sectionRef, canRender])

  // Follow the scroll only while the story is on screen, so it costs nothing elsewhere.
  useEffect(() => {
    if (!active) return undefined
    let frame = 0
    const track = () => {
      const progress = progressRef.current
      setChapter(Math.min(story.length - 1, Math.floor(progress * story.length * 0.999)))
      frame = requestAnimationFrame(track)
    }
    frame = requestAnimationFrame(track)
    return () => cancelAnimationFrame(frame)
  }, [active, progressRef])

  if (!canRender) {
    return (
      <section className="story story--flat" id="story" aria-labelledby="story-title">
        <div className="container story__flat-wrap">
          <div>
            <p className="eyebrow">Tear · Pour · Shake</p>
            <h2 id="story-title">Ek sachet. Poora swaad.</h2>
            <ol className="story__steps">
              {story.map((step) => (
                <li key={step.label}>
                  <strong>{step.title}</strong> {step.text}
                </li>
              ))}
            </ol>
          </div>
          <StaticPack />
        </div>
      </section>
    )
  }

  return (
    <section className="story" id="story" ref={sectionRef} aria-labelledby="story-title">
      <div className="story__sticky">
        <div className="story__backdrop" aria-hidden="true">
          <span>24 G</span>
        </div>
        <div className="container story__layout">
          <div className={`story__copy ${chapter === story.length - 1 ? 'is-final' : ''}`}>
            <p className="eyebrow">One sachet · One shake</p>
            <h2 id="story-title" className="visually-hidden">
              How a VedikCare shake is made
            </h2>
            <div className="story__chapters" aria-live="polite">
              {story.map((step, index) => (
                <div key={step.label} className={`story__chapter ${index === chapter ? 'is-current' : ''}`} aria-hidden={index !== chapter}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
            <ol className="story__dots" aria-hidden="true">
              {story.map((step, index) => (
                <li key={step.label} className={index <= chapter ? 'is-done' : ''}>
                  {step.label}
                </li>
              ))}
            </ol>
            <div className={`story__finale ${chapter === story.length - 1 ? 'is-shown' : ''}`} aria-hidden={chapter !== story.length - 1}>
              <ul className="story__benefits">
                {storyBenefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="button button--primary" to={paths.product} tabIndex={chapter === story.length - 1 ? 0 : -1}>
                Get your box of 28 →
              </Link>
            </div>
          </div>

          <div className="story__scene" role="img" aria-label="3D VedikCare sachet turning, surrounded by its ingredients, then torn open, poured into a glass and shaken">
            {!ready && <StaticPack />}
            <SceneBoundary fallback={<StaticPack />}>
              <Suspense fallback={null}>
                <Scene progressRef={progressRef} active={active} onReady={() => setReady(true)} />
              </Suspense>
            </SceneBoundary>
          </div>
        </div>
        <p className="story__hint" aria-hidden="true">
          Scroll to make your shake ↓
        </p>
      </div>
    </section>
  )
}
