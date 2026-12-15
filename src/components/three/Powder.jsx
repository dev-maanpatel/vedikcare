import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'

const COUNT = 220

// A steady pseudo-random number between 0 and 1 for each grain, so the stream looks natural.
const random = (seed) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

// A stream of powder grains falling from the sachet mouth into the glass.
export default function Powder({ stateRef, color, fromY, toY, x }) {
  const points = useRef(null)
  const geometry = useMemo(() => {
    const buffer = new BufferGeometry()
    buffer.setAttribute('position', new BufferAttribute(new Float32Array(COUNT * 3), 3))
    return buffer
  }, [])

  useFrame(({ clock }) => {
    const { pour, tip } = stateRef.current
    points.current.visible = pour > 0.02
    if (!points.current.visible) return
    const array = geometry.attributes.position.array
    const time = clock.elapsedTime
    const top = fromY.current
    for (let index = 0; index < COUNT; index += 1) {
      const fall = (time * 0.9 + index / COUNT) % 1
      const wobble = (random(index) - 0.5) * 0.3
      array[index * 3] = x + wobble * (0.5 + fall * 0.6)
      array[index * 3 + 1] = top + (toY - top) * fall * (0.6 + 0.4 * tip)
      array[index * 3 + 2] = (random(index + 500) - 0.5) * 0.2
    }
    geometry.attributes.position.needsUpdate = true
    points.current.material.opacity = pour
  })

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial color={color} size={0.065} sizeAttenuation transparent depthWrite={false} />
    </points>
  )
}
