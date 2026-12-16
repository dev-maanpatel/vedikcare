import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import { MathUtils, Vector2 } from 'three'
import { sceneState, segment } from './choreography'
import Glass3D from './Glass3D'
import Ingredients3D from './Ingredients3D'
import Powder from './Powder'
import Sachet3D from './Sachet3D'

const { lerp, damp } = MathUtils
const DRINK = '#8a5a44'
const GLASS_X = 0.9
const GLASS_Y = -0.95

function Stage({ progressRef, onReady, framed }) {
  const root = useRef(null)
  const sachet = useRef(null)
  const glass = useRef(null)
  const stage = useRef(null)
  const mouth = useRef(0.6)
  const center = useRef(new Vector2())
  const eased = useRef(progressRef.current)
  const stateRef = useRef(sceneState(progressRef.current))
  const viewport = useThree((state) => state.viewport)
  const size = useThree((state) => state.size)
  // On wide screens the canvas spans the whole section: the scene sits on the right, large.
  const wide = !framed && size.width >= 900
  const scale = wide ? Math.min(viewport.height / 5.3, viewport.width / 9) : Math.min(1.25, viewport.width / 4.8, viewport.height / 4.7)
  const offsetX = wide ? viewport.width * 0.2 : 0
  const offsetY = viewport.height * (wide ? 0.04 : -0.04)
  // Phones: in the glass stage the sachet and glass sit closer together and a little smaller, so neither crowds the edges.
  const glassX = wide ? GLASS_X : 0.95
  const asideX = wide ? -0.9 : -1.0
  const narrowShrink = wide ? 0 : 0.04

  useEffect(() => {
    onReady?.()
  }, [onReady])

  useFrame(({ clock, pointer }, delta) => {
    eased.current = damp(eased.current, progressRef.current, 4.5, Math.min(delta, 0.05))
    const progress = eased.current
    const state = sceneState(progress)
    stateRef.current = state
    const time = clock.elapsedTime

    // Wide screens: while the sachet is alone it stands closer to the words (no empty middle),
    // then the stage moves back right to make room for the glass.
    if (wide) stage.current.position.x = viewport.width * lerp(0.12, 0.2, segment(progress, 0.3, 0.46))

    root.current.rotation.y = damp(root.current.rotation.y, pointer.x * 0.2, 4, delta)
    root.current.rotation.x = damp(root.current.rotation.x, -pointer.y * 0.08, 4, delta)

    // Centre stage on its own, then step aside for the glass, then tip over it to pour.
    const bob = Math.sin(time * 1.1) * 0.06 * (1 - state.tip)
    const restX = lerp(0, asideX, state.glass)
    const restY = lerp(0.05, 0.25, state.glass)
    sachet.current.position.set(lerp(restX, glassX - 0.93, state.tip), lerp(restY + bob, 0.8, state.tip), 0)
    sachet.current.rotation.set(0, state.spin * Math.PI * 2 + Math.sin(time * 0.7) * 0.2 * (1 - state.tip), lerp(0.2 * state.glass, -2.3, state.tip))
    // Alone on stage at the start, the sachet is shown larger; it settles to its normal size before the ingredients circle it.
    const hero = wide ? lerp(1.32, 1, segment(progress, 0.14, 0.24)) : 1
    sachet.current.scale.setScalar(lerp(0.62, 0.85, state.appear) * hero * lerp(1.08, 1, state.glass) * lerp(1, 0.82, state.tip) * (1 - narrowShrink * state.glass))
    center.current.set(sachet.current.position.x, sachet.current.position.y)
    mouth.current = sachet.current.position.y - 0.83

    glass.current.visible = state.glass > 0.01
    glass.current.scale.setScalar(lerp(0.4, 1, state.glass) * (1 - narrowShrink * 0.5))
    glass.current.position.set(glassX + (1 - state.glass) * 1.2, GLASS_Y + segment(progress, 0.9, 1) * 0.15, 0)
    glass.current.rotation.z = Math.sin(time * 22) * 0.12 * state.shake
    glass.current.rotation.y = Math.sin(time * 0.6) * 0.15
  })

  return (
    <group ref={stage} scale={scale} position={[offsetX, offsetY, 0]}>
      <group ref={root}>
        <group ref={sachet}>
          <Sachet3D stateRef={stateRef} />
        </group>
        <Ingredients3D stateRef={stateRef} center={center} />
        <group ref={glass}>
          <Glass3D stateRef={stateRef} color={DRINK} />
        </group>
        <Powder stateRef={stateRef} color="#5a3220" fromY={mouth} toY={GLASS_Y} x={glassX} />
      </group>
    </group>
  )
}

export default function Scene({ progressRef, active, onReady, framed = false }) {
  return (
    <Canvas
      resize={{ offsetSize: true }}
      camera={{ position: [0, 0, 9.5], fov: 35 }}
      dpr={[1, 1.5]}
      performance={{ min: 0.6 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={1.9} />
      <directionalLight position={[3, 5, 6]} intensity={1.3} />
      <pointLight position={[-4, 1, 2]} color="#fff6e0" intensity={8} />
      <pointLight position={[4, -2, 1]} color="#c8d2a8" intensity={8} />
      <Suspense fallback={null}>
        <Stage progressRef={progressRef} onReady={onReady} framed={framed} />
      </Suspense>
    </Canvas>
  )
}
