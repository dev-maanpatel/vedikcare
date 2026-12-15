import { MathUtils } from 'three'

const { clamp, smoothstep } = MathUtils

// How far `value` has travelled between `from` and `to`, eased and held at 0 or 1 outside.
export const segment = (value, from, to) => smoothstep(clamp(value, 0, 1), from, to)

// Everything that happens in the 3D story, as a function of scroll progress (0 to 1).
// Five chapters of 0.2 each: meet, inside, tear, pour, shake.
export function sceneState(progress) {
  return {
    appear: segment(progress, 0, 0.06),
    spin: segment(progress, 0.02, 0.2),
    orbit: segment(progress, 0.2, 0.3) * (1 - segment(progress, 0.36, 0.44)),
    tear: segment(progress, 0.42, 0.56),
    tip: segment(progress, 0.6, 0.7) * (1 - segment(progress, 0.8, 0.88)),
    pour: segment(progress, 0.64, 0.7) * (1 - segment(progress, 0.78, 0.82)),
    fill: segment(progress, 0.65, 0.82),
    shake: segment(progress, 0.86, 0.93),
    glass: segment(progress, 0.42, 0.56),
  }
}
