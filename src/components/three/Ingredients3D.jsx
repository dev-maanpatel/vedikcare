import { useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { SRGBColorSpace, TextureLoader } from 'three'

// The real ingredient photos from the product page.
const ART = ['pea', 'mung', 'whey', 'moringa', 'pumpkin', 'fenugreek', 'vijaysar', 'monk'].map((name) => `/assets/ingredients/${name}.webp`)
const RADIUS_X = 1.95
const RADIUS_Y = 1.45

// Ingredients circle the sachet in chapter two, then drift away.
export default function Ingredients3D({ stateRef, center }) {
  const group = useRef(null)
  const sprites = useRef([])
  const textures = useLoader(TextureLoader, ART)

  useMemo(() => {
    textures.forEach((texture) => {
      texture.colorSpace = SRGBColorSpace
    })
  }, [textures])

  useFrame(({ clock }) => {
    const { orbit } = stateRef.current
    group.current.visible = orbit > 0.01
    if (!group.current.visible) return
    group.current.position.set(center.current.x, center.current.y, 0)
    const time = clock.elapsedTime * 0.35
    sprites.current.forEach((sprite, index) => {
      const angle = (index / ART.length) * Math.PI * 2 + time
      const reach = 0.4 + orbit * 0.6
      sprite.position.set(Math.cos(angle) * RADIUS_X * reach, Math.sin(angle) * RADIUS_Y * reach, 0.5 + Math.cos(angle) * 0.4)
      sprite.scale.setScalar(0.78 * orbit)
      sprite.material.opacity = orbit
    })
  })

  return (
    <group ref={group}>
      {textures.map((texture, index) => (
        <sprite key={ART[index]} ref={(node) => (sprites.current[index] = node)}>
          <spriteMaterial map={texture} transparent depthWrite={false} />
        </sprite>
      ))}
    </group>
  )
}
