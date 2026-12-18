import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PointMaterial, Points } from '@react-three/drei'
import type { Group } from 'three'

const PARTICLES = 1600
/** Desplazamiento horizontal para que la esfera no quede detrás del nombre. */
const OFFSET_X = 2.4

/** Coordenadas normalizadas del mouse (-1..1) compartidas con la escena. */
const pointer = { x: 0, y: 0 }

function randomSphere(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    // Distribución en un cascarón esférico grueso
    const r = radius * (0.55 + Math.random() * 0.75)
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = r * Math.cos(phi)
  }
  return positions
}

function Scene() {
  const group = useRef<Group>(null)
  const core = useRef<Group>(null)
  const positions = useMemo(() => randomSphere(PARTICLES, 3.4), [])

  useFrame((_, delta) => {
    if (!group.current || !core.current) return
    group.current.rotation.y += delta * 0.05
    // Inclinación suave hacia el mouse (lerp)
    group.current.rotation.x += (pointer.y * 0.35 - group.current.rotation.x) * 0.04
    group.current.position.x += (OFFSET_X + pointer.x * 0.4 - group.current.position.x) * 0.04
    core.current.rotation.y -= delta * 0.18
    core.current.rotation.z += delta * 0.06
  })

  return (
    <group ref={group} position-x={OFFSET_X}>
      <Points positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#22d3ee" size={0.025} sizeAttenuation depthWrite={false} opacity={0.85} />
      </Points>
      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.55, 2]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.45} />
        </mesh>
        <mesh scale={1.12}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.18} />
        </mesh>
      </group>
    </group>
  )
}

/** Fondo 3D del hero: campo de partículas + esfera wireframe que reacciona al mouse. */
export default function HeroScene3D() {
  const wrapper = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    if (wrapper.current) io.observe(wrapper.current)
    return () => {
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [])

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={inView ? 'always' : 'never'}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
