import { useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { DoubleSide, PlaneGeometry, SRGBColorSpace, TextureLoader } from 'three'

// The real pack artwork: the body of the sachet and the strip that tears off the top.
const ART = ['/assets/product/sachet-torn-body.webp', '/assets/product/sachet-flap.webp']
const WIDTH = 2
const HEIGHT = (WIDTH * 908) / 620
const FLAP_HEIGHT = (WIDTH * 74) / 620

// A flat plane puffed out in the middle, like a filled pouch.
function createPouch() {
  const geometry = new PlaneGeometry(WIDTH, HEIGHT, 32, 40)
  const position = geometry.attributes.position
  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index) / (WIDTH / 2)
    const y = position.getY(index) / (HEIGHT / 2)
    const bulge = Math.cos((x * Math.PI) / 2) * Math.cos((y * Math.PI) / 2)
    position.setZ(index, 0.02 + Math.max(0, bulge) ** 0.6 * 0.2)
  }
  geometry.computeVertexNormals()
  return geometry
}

export default function Sachet3D({ stateRef }) {
  const flap = useRef(null)
  const pouch = useMemo(createPouch, [])
  const [body, strip] = useLoader(TextureLoader, ART)

  useMemo(() => {
    body.colorSpace = SRGBColorSpace
    strip.colorSpace = SRGBColorSpace
  }, [body, strip])

  useFrame(() => {
    const { tear } = stateRef.current
    flap.current.position.set(tear * 2.2, HEIGHT / 2 - FLAP_HEIGHT / 2 + tear * 1.2, 0.03 + tear * 0.8)
    flap.current.rotation.set(tear * 1.5, tear * 0.6, -tear * 1.8)
    flap.current.visible = tear < 0.98
  })

  return (
    <group>
      <mesh geometry={pouch}>
        <meshStandardMaterial map={body} alphaTest={0.5} roughness={0.55} />
      </mesh>
      <mesh geometry={pouch} rotation={[0, Math.PI, 0]}>
        <meshStandardMaterial map={body} alphaTest={0.5} color="#e9e2d4" roughness={0.55} />
      </mesh>
      <mesh ref={flap}>
        <planeGeometry args={[WIDTH, FLAP_HEIGHT]} />
        <meshStandardMaterial map={strip} alphaTest={0.5} side={DoubleSide} roughness={0.55} />
      </mesh>
    </group>
  )
}
