import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { prepVideo, story, storyBenefits } from '../../data/content'
import { discountPercent, product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { formatPrice } from '../../utils/format'
import { supportsWebGL } from '../../utils/webgl'
import SceneBoundary from '../three/SceneBoundary'
import Icon from '../ui/Icon'

const Scene = lazy(() => import('../three/Scene'))

const STEPS = story.length
const ANIMATION_S = 15 // one run of the 3D animation, Meet it → Shake
const HOLD_S = 2 // the finished shake stays on screen before the loop starts again
const FADE_MS = 600

// "One sachet · One shake": the steps and the buy box on the left, the preparation video on the right.
// The video file is set in data/content.js (prepVideo). While it is not there yet, the same frame
// plays the 3D sachet animation on a loop; with reduced motion or no WebGL it shows the poster photo.
export default function PrepVideo() {
  const { addToCart } = usePurchase()
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const railRef = useRef(null)
  const progressRef = useRef(0)
  const clockRef = useRef(0)
  const [mode, setMode] = useState('checking') // checking | video | animation | still
  const [chapter, setChapter] = useState(0)
  const [visible, setVisible] = useState(false)
  // The 3D bundle (~250 kB gzipped) is only fetched once the section is close to the screen.
  const [near, setNear] = useState(false)
  const [controls, setControls] = useState(false)
  const [fading, setFading] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)

  // Use the real video if the file is there; otherwise fall back to the 3D animation.
  useEffect(() => {
    let cancelled = false
    const fallback = () => (!reduced && supportsWebGL() ? 'animation' : 'still')
    fetch(prepVideo.mp4, { method: 'HEAD' })
      .then((response) => {
        const type = response.headers.get('content-type') ?? ''
        if (!cancelled) setMode(response.ok && type.startsWith('video') ? 'video' : fallback())
      })
      .catch(() => {
        if (!cancelled) setMode(fallback())
      })
    return () => {
      cancelled = true
    }
  }, [reduced])

  useEffect(() => {
    if (import.meta.env.DEV && mode === 'animation') {
      console.info(`[VedikCare] No preparation video found at ${prepVideo.mp4} — showing the 3D animation instead.`)
    }
  }, [mode])

  // Only play while the section is on screen.
  useEffect(() => {
    const node = sectionRef.current
    if (!node || !('IntersectionObserver' in window)) {
      setVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = sectionRef.current
    if (!node || !('IntersectionObserver' in window)) {
      setNear(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const setRail = (value) => railRef.current?.style.setProperty('--p', value.toFixed(4))

  // Video: play when visible, follow its time for the step labels.
  useEffect(() => {
    const video = videoRef.current
    if (mode !== 'video' || !video) return undefined
    if (visible && !reduced) video.play().catch(() => {})
    else video.pause()
    const onTime = () => {
      if (!video.duration) return
      const share = video.currentTime / video.duration
      setRail(share)
      let current = 0
      prepVideo.chapterStarts.forEach((start, index) => {
        if (share >= start) current = index
      })
      setChapter(current)
    }
    video.addEventListener('timeupdate', onTime)
    return () => video.removeEventListener('timeupdate', onTime)
  }, [mode, visible, reduced])

  // 3D animation: a timed loop through the five steps, with a short fade between runs.
  useEffect(() => {
    if (mode !== 'animation' || !visible) return undefined
    let frame = 0
    let last = performance.now()
    let resetTimer = 0
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      clockRef.current += dt
      const t = clockRef.current
      const progress = Math.min(1, t / ANIMATION_S)
      progressRef.current = progress
      setRail(progress)
      setChapter(Math.min(STEPS - 1, Math.floor(progress * STEPS * 0.999)))
      if (t >= ANIMATION_S + HOLD_S && !resetTimer) {
        setFading(true)
        resetTimer = window.setTimeout(() => {
          clockRef.current = 0
          progressRef.current = 0
          resetTimer = 0
          window.setTimeout(() => setFading(false), 250)
        }, FADE_MS)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(resetTimer)
    }
  }, [mode, visible])

  const goTo = useCallback(
    (index) => {
      setChapter(index)
      if (mode === 'video' && videoRef.current?.duration) {
        videoRef.current.currentTime = prepVideo.chapterStarts[index] * videoRef.current.duration
      } else if (mode === 'animation') {
        clockRef.current = (index / STEPS) * ANIMATION_S + 0.4
      }
    },
    [mode],
  )

  const step = story[chapter]
  const poster = <img className="prep__poster" src={prepVideo.poster} alt="An opened VedikCare chocolate sachet next to a glass of milk, the powder mixing in, and the finished shake" width="960" height="600" loading="lazy" />

  return (
    <section className="prep" id="story" ref={sectionRef} aria-labelledby="prep-title">
      <div className="container prep__grid">
        <div className="prep__copy">
          <p className="eyebrow">One sachet · One shake</p>
          <h2 id="prep-title" className="prep__title">
            <span key={chapter}>{step.title}</span>
          </h2>
          <p className="prep__text" key={`text-${chapter}`}>
            {step.text}
          </p>

          <ol className="prep__steps" aria-label="Preparation steps">
            {story.map((item, index) => (
              <li key={item.label}>
                <button
                  type="button"
                  className={index === chapter ? 'is-current' : index < chapter ? 'is-done' : ''}
                  aria-current={index === chapter ? 'step' : undefined}
                  onClick={() => goTo(index)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ol>

          <ul className="prep__facts">
            {storyBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="prep__buy">
            <p className="prep__price">
              <strong>{formatPrice(product.price)}</strong> <s>{formatPrice(product.mrp)}</s> <em>{discountPercent}% off</em>
              <span>Box of 28 sachets · free delivery on prepaid orders</span>
            </p>
            <div className="prep__actions">
              <button type="button" className="button button--gold" onClick={(event) => addToCart(1, event)}>
                <Icon name="bag" size={18} /> Add to cart
              </button>
              <Link className="button button--outline" to={paths.product}>
                View details <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="prep__stage">
          <span className="prep__ring" aria-hidden="true" />
          <span className="prep__cocoa" aria-hidden="true" />
          <div className={`prep__frame ${fading ? 'is-fading' : ''} prep__frame--${mode}`}>
            {mode === 'video' && (
              <video
                ref={videoRef}
                className="prep__video"
                poster={prepVideo.poster}
                muted
                loop
                playsInline
                autoPlay={!reduced}
                preload="metadata"
                controls={controls || reduced}
                onPointerDown={() => setControls(true)}
                aria-label="Video: making a VedikCare chocolate protein shake, from opening the sachet to the finished shake"
              >
                <source src={prepVideo.webm} type="video/webm" />
                <source src={prepVideo.mp4} type="video/mp4" />
              </video>
            )}

            {mode === 'animation' && (
              <div className="prep__scene" role="img" aria-label="3D animation: the VedikCare sachet, its ingredients, tearing it open, pouring it into a glass and shaking">
                {!sceneReady && poster}
                {near && (
                  <SceneBoundary fallback={poster}>
                    <Suspense fallback={null}>
                      <Scene framed progressRef={progressRef} active={visible} onReady={() => setSceneReady(true)} />
                    </Suspense>
                  </SceneBoundary>
                )}
              </div>
            )}

            {(mode === 'still' || mode === 'checking') && poster}

            <span className="prep__tag">
              <i aria-hidden="true" /> One sachet · 200 ml · one shake
            </span>

            <div className="prep__rail" ref={railRef} aria-hidden="true">
              <ol>
                {story.map((item, index) => (
                  <li key={item.label} className={index === chapter ? 'is-current' : index < chapter ? 'is-done' : ''}>
                    {item.label}
                  </li>
                ))}
              </ol>
              <span className="prep__bar">
                <i />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
