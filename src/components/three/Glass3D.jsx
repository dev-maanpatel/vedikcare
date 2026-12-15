import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { DoubleSide } from 'three'

const GLASS_HEIGHT = 1.7
const LIQUID_HEIGHT = 1.45
const BOTTOM = -GLASS_HEIGHT / 2 + 0.06

// A clear glass whose chocolate shake rises as the powder is poured in.
export default function Glass3D({ stateRef, color }) {
  const liquid = useRef(null)
  const foam = useRef(null)

  useFrame(({ clock }) => {
    const { fill, shake } = stateRef.current
    const height = Math.max(0.001, fill * LIQUID_HEIGHT)
    liquid.current.scale.y = height / LIQUID_HEIGHT
    liquid.current.position.y = BOTTOM + height / 2
    liquid.current.visible = fill > 0.01
    foam.current.visible = fill > 0.01
    foam.current.position.y = BOTTOM + height
    foam.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 22) * 0.02 * shake)
  })

  return (
    <group>
      <mesh ref={liquid}>
        <cylinderGeometry args={[0.55, 0.46, LIQUID_HEIGHT, 48]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh ref={foam} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 48]} />
        <meshStandardMaterial color="#c9a283" roughness={0.6} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.62, 0.5, GLASS_HEIGHT, 48, 1, true]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.22} roughness={0.05} metalness={0.1} side={DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, -GLASS_HEIGHT / 2 + 0.03, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.06, 48]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.45} roughness={0.1} />
      </mesh>
    </group>
  )
}
