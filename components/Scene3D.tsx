'use client'

import { useRef, useMemo, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

// ── Camera ─────────────────────────────────────────────────────────────────────
function CameraRig({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  useFrame(({ camera }) => {
    const t = scrollRef.current
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(t * Math.PI) * 2.2, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -t * 62, 0.07)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 + Math.sin(t * Math.PI * 2) * 1.5, 0.04)
    camera.lookAt(0, camera.position.y, 0)
  })
  return null
}

// ── Ambient Dust (Minimal replacement for stars/petals) ────────────────────────
function Dust() {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const arr = new Float32Array(5000 * 3)
    for (let i = 0; i < 5000; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 200
      arr[i * 3 + 1] = (Math.random() - 0.5) * 150
      arr[i * 3 + 2] = (Math.random() - 0.5) * 80
    }
    return arr
  }, [])
  useFrame((_, dt) => { 
    ref.current.rotation.y += dt * 0.002
    ref.current.rotation.x += dt * 0.001
  })
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#1c1c1e" size={0.03} sizeAttenuation depthWrite={false} opacity={0.3} />
    </Points>
  )
}

// ── Hero scene: Abstract Geometry ──────────────────────────────────────────────
function HeroScene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const arr = new Float32Array(3000 * 3)
    for (let i = 0; i < 3000; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.4 + Math.random() * 0.8
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, t * 0.05 + x * 0.2, 0.05)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, Math.sin(t * 0.035) * 0.2 - y * 0.2, 0.05)
    ;(ref.current.material as THREE.PointsMaterial).opacity =
      Math.max(0, 1 - scrollRef.current * 12) * 0.4
  })

  return (
    <group position={[0, 0, 0]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#1c1c1e" size={0.015} sizeAttenuation depthWrite={false} opacity={0.5} />
      </Points>
      <pointLight color="#1c1c1e" intensity={2} distance={12} />
    </group>
  )
}

// ── About scene: Abstract Wireframes ────────────────────────────────────────────
function WireShape({
  position, geometry, color, speed, floatIntensity,
}: {
  position: [number, number, number]
  geometry: React.ReactNode
  color: string
  speed: number
  floatIntensity: number
}) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((s) => {
    const t = s.clock.elapsedTime * speed * 0.5
    ref.current.rotation.x = t * 0.35
    ref.current.rotation.y = t * 0.22
  })
  return (
    <Float speed={speed} floatIntensity={floatIntensity} rotationIntensity={0}>
      <mesh ref={ref} position={position}>
        {geometry}
        <meshStandardMaterial color={color} wireframe transparent opacity={0.2} />
      </mesh>
    </Float>
  )
}

function AboutScene() {
  return (
    <group position={[0, -10, 0]}>
      <WireShape position={[3.8, 0.8, -2]} geometry={<dodecahedronGeometry args={[1.9, 0]} />} color="#1c1c1e" speed={1.0} floatIntensity={0.6} />
      <WireShape position={[-3.8, -0.8, -1]} geometry={<icosahedronGeometry args={[2, 0]} />} color="#3a3a3c" speed={0.8} floatIntensity={0.8} />
      <WireShape position={[0.5, -2.8, -3]} geometry={<icosahedronGeometry args={[1.4, 0]} />} color="#5a5a5c" speed={1.2} floatIntensity={0.4} />
      <WireShape position={[-1.5, 2, -1.5]} geometry={<octahedronGeometry args={[1.2, 0]} />} color="#2c2c2e" speed={0.9} floatIntensity={0.5} />
      <pointLight color="#1c1c1e" intensity={1} distance={14} />
    </group>
  )
}

// ── Projects scene: Stark abstract forms ────────────────────────────────────────
function ProjectsScene() {
  const shapes: { pos: [number, number, number]; color: string; speed: number }[] = [
    { pos: [-3.5, 1.5, -2],  color: '#1c1c1e', speed: 0.8 },
    { pos: [3.5,  1,   -1],  color: '#2c2c2e', speed: 0.6 },
    { pos: [0,   -1.5, -3],  color: '#3a3a3c', speed: 1.0 },
    { pos: [-4,  -1.5, -0.5],color: '#1c1c1e', speed: 0.7 },
    { pos: [4,   -2,   -2],  color: '#2c2c2e', speed: 0.5 },
  ]

  return (
    <group position={[0, -34, 0]}>
      {shapes.map(({ pos, color, speed }, i) => (
        <WireShape
          key={i}
          position={pos}
          color={color}
          speed={speed}
          floatIntensity={0.3 + (i % 3) * 0.15}
          geometry={
            i === 0 ? <boxGeometry args={[1.5, 1.5, 1.5]} /> :
            i === 1 ? <octahedronGeometry args={[1.5, 0]} /> :
            i === 2 ? <dodecahedronGeometry args={[1.2, 0]} /> :
            i === 3 ? <icosahedronGeometry args={[1.2, 0]} /> :
                      <boxGeometry args={[1.2, 1.2, 1.2]} />
          }
        />
      ))}
      <pointLight color="#1c1c1e" intensity={1.5} distance={20} />
    </group>
  )
}

// ── Experience scene: Minimal Orbital Rings ───────────────────────────────────
function OrbitalRing({ y, radius, index }: { y: number; radius: number; index: number }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((s) => {
    ref.current.rotation.z = s.clock.elapsedTime * 0.2 + index * 1.2
    ref.current.rotation.x = Math.PI / 2 + Math.sin(s.clock.elapsedTime * 0.1 + index) * 0.2
  })
  return (
    <mesh ref={ref} position={[0, y, 0]}>
      <torusGeometry args={[radius, 0.005, 8, 48]} />
      <meshBasicMaterial color="#1c1c1e" transparent opacity={0.25} />
    </mesh>
  )
}

function ExperienceScene() {
  const milestones = [-2.5, -0.5, 1.5, 3.5]
  return (
    <group position={[0, -46, 0]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 8, 8]} />
        <meshStandardMaterial color="#1c1c1e" emissive="#1c1c1e" emissiveIntensity={0.2} />
      </mesh>
      {milestones.map((y, i) => (
        <Float key={i} floatIntensity={0.1} speed={1}>
          <mesh position={[0, y, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#1c1c1e" emissive="#1c1c1e" emissiveIntensity={0.4} />
          </mesh>
        </Float>
      ))}
      {milestones.map((y, i) => (
        <OrbitalRing key={i} y={y} radius={0.8 + i * 0.2} index={i} />
      ))}
      <pointLight color="#1c1c1e" intensity={1.5} distance={15} />
    </group>
  )
}

// ── Contact scene: Minimal Pulsing Core ───────────────────────────────────────
function ContactScene() {
  const orbitRef = useRef<THREE.Group>(null!)
  const coreRef  = useRef<THREE.Mesh>(null!)

  const orbitPositions = useMemo<[number, number, number][]>(() =>
    Array.from({ length: 150 }, (_, i) => {
      const theta = (i / 150) * Math.PI * 2
      const phi   = Math.acos(2 * (i / 150) - 1)
      const r     = 2.0 + Math.sin(i * 0.45) * 0.3
      return [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]
    }), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer
    
    orbitRef.current.rotation.y = THREE.MathUtils.lerp(orbitRef.current.rotation.y, t * 0.1 + x * 0.2, 0.05)
    orbitRef.current.rotation.x = THREE.MathUtils.lerp(orbitRef.current.rotation.x, Math.sin(t * 0.15) * 0.3 - y * 0.2, 0.05)
    
    const pulse = 1 + Math.sin(t * 1.5) * 0.05
    coreRef.current.scale.setScalar(pulse)
  })

  return (
    <group position={[0, -58, 0]}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#1c1c1e" emissive="#1c1c1e" emissiveIntensity={0.5} />
      </mesh>
      <group ref={orbitRef}>
        {orbitPositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#1c1c1e' : '#3a3a3c'} transparent opacity={0.6} />
          </mesh>
        ))}
      </group>
      <pointLight color="#1c1c1e" intensity={4} distance={22} />
    </group>
  )
}

// ── Scene inner (runs inside Canvas context) ──────────────────────────────────
function SceneInner() {
  const scrollRef = useRef(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <CameraRig scrollRef={scrollRef} />
      <Dust />
      <Suspense fallback={null}>
        {/* Videos removed to maintain pure monochrome generative aesthetic */}
      </Suspense>
      <HeroScene scrollRef={scrollRef} />
      <AboutScene />
      <ProjectsScene />
      <ExperienceScene />
      <ContactScene />
    </>
  )
}

// ── Export ────────────────────────────────────────────────────────────────────
export function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <SceneInner />
      </Suspense>
    </Canvas>
  )
}
