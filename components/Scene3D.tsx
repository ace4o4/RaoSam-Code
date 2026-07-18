'use client'

import { useRef, useMemo, useEffect, useState, Suspense } from 'react'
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

// ── Ambient star field ─────────────────────────────────────────────────────────
function Stars() {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const arr = new Float32Array(4000 * 3)
    for (let i = 0; i < 4000; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 200
      arr[i * 3 + 1] = (Math.random() - 0.5) * 150
      arr[i * 3 + 2] = (Math.random() - 0.5) * 80
    }
    return arr
  }, [])
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.004 })
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#ffd0e0" size={0.05} sizeAttenuation depthWrite={false} opacity={0.28} />
    </Points>
  )
}

// ── Falling cherry blossom petals ──────────────────────────────────────────────
function Petals() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const COUNT = 280

  const geo = useMemo(() => new THREE.PlaneGeometry(1, 1.2), [])
  const mat = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#ffb0c8', transparent: true, opacity: 0.72, side: THREE.DoubleSide,
  }), [])

  const data = useMemo(() => Array.from({ length: COUNT }, () => ({
    x: (Math.random() - 0.5) * 60,
    y: Math.random() * 100 - 5,
    z: (Math.random() - 0.5) * 30,
    vy: 0.006 + Math.random() * 0.012,
    rx: Math.random() * Math.PI * 2,
    rz: Math.random() * Math.PI * 2,
    phase: Math.random() * Math.PI * 2,
    scale: 0.08 + Math.random() * 0.08,
  })), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    data.forEach((p, i) => {
      p.y -= p.vy
      if (p.y < -15) { p.y = 100; p.x = (Math.random() - 0.5) * 60 }
      dummy.position.set(p.x + Math.sin(t * 0.35 + p.phase) * 0.5, p.y, p.z)
      dummy.rotation.set(p.rx + t * 0.25, 0, p.rz + t * 0.12)
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={meshRef} args={[geo, mat, COUNT]} />
}

// ── Video plane (hero section only) ───────────────────────────────────────────
function VideoBackground({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const [tex, setTex] = useState<THREE.VideoTexture | null>(null)
  const meshRef = useRef<THREE.Mesh>(null!)

  useEffect(() => {
    const videos = ['/hero.mp4', '/second.mp4']
    let idx = 0
    const v = document.createElement('video')
    v.src = videos[0]
    v.autoplay = true
    v.muted = true
    v.loop = false
    v.playsInline = true
    v.play().catch(() => {})
    v.addEventListener('ended', () => {
      idx = (idx + 1) % videos.length
      v.src = videos[idx]
      v.play().catch(() => {})
    })
    ;(window as any).__videoEl = v
    const texture = new THREE.VideoTexture(v)
    setTex(texture)
    return () => { v.pause(); v.src = ''; texture.dispose() }
  }, [])

  useFrame(() => {
    if (!meshRef.current) return
    const mat = meshRef.current.material as THREE.MeshBasicMaterial
    mat.opacity = Math.max(0, 1 - scrollRef.current * 8)
  })

  if (!tex) return null
  return (
    <mesh ref={meshRef} position={[0, 0, -8]}>
      <planeGeometry args={[24, 14]} />
      <meshBasicMaterial map={tex} transparent opacity={1} />
    </mesh>
  )
}

// ── Hero scene: rotating particle sphere (Y = 0) ───────────────────────────────
function HeroScene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const arr = new Float32Array(2800 * 3)
    for (let i = 0; i < 2800; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.6 + Math.random() * 0.7
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.07
    ref.current.rotation.x = Math.sin(t * 0.035) * 0.2
    ;(ref.current.material as THREE.PointsMaterial).opacity =
      Math.max(0, 1 - scrollRef.current * 12) * 0.65
  })

  return (
    <group position={[0, 0, 0]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#e8729a" size={0.02} sizeAttenuation depthWrite={false} opacity={0.65} />
      </Points>
      <pointLight color="#e8729a" intensity={3} distance={12} />
    </group>
  )
}

// ── About scene: floating wireframe geometries (Y = -10) ──────────────────────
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
        <meshStandardMaterial color={color} wireframe transparent opacity={0.65} />
      </mesh>
    </Float>
  )
}

function AboutScene() {
  return (
    <group position={[0, -10, 0]}>
      <WireShape position={[3.8, 0.8, -2]} geometry={<dodecahedronGeometry args={[1.9, 0]} />} color="#e8729a" speed={1.4} floatIntensity={0.6} />
      <WireShape position={[-3.8, -0.8, -1]} geometry={<torusGeometry args={[2, 0.4, 16, 48]} />} color="#ffd0e0" speed={1.0} floatIntensity={0.8} />
      <WireShape position={[0.5, -2.8, -3]} geometry={<icosahedronGeometry args={[1.4, 1]} />} color="#c0487a" speed={1.8} floatIntensity={0.4} />
      <WireShape position={[-1.5, 2, -1.5]} geometry={<octahedronGeometry args={[1.2, 0]} />} color="#ffd0e0" speed={1.2} floatIntensity={0.5} />
      <pointLight color="#e8729a" intensity={2.5} distance={14} />
    </group>
  )
}

// ── Skills scene: glowing node constellation (Y = -22) ────────────────────────
const NODE_POSITIONS: [number, number, number][] = [
  [0, 0, 0], [2.5, 1.2, -1], [-2.2, 1.5, 0.5], [1, -2, 1],
  [-1.8, -1.5, -1], [3.2, -1.2, 0], [-3.2, 0.5, 1], [0.5, 2.8, -1.5],
  [-0.5, -2.8, 0.5], [2.2, 2.2, 1], [-2.5, -0.5, -1.5], [3, 1.5, -0.5],
]
const NODE_COLORS = ['#e8729a', '#ffd0e0', '#c0487a']

function SkillsScene() {
  const linePositions = useMemo(() => {
    const verts: number[] = []
    for (let i = 0; i < NODE_POSITIONS.length; i++) {
      for (let j = i + 1; j < NODE_POSITIONS.length; j++) {
        const [ax, ay, az] = NODE_POSITIONS[i]
        const [bx, by, bz] = NODE_POSITIONS[j]
        if (Math.hypot(ax - bx, ay - by, az - bz) < 3.8)
          verts.push(ax, ay, az, bx, by, bz)
      }
    }
    return new Float32Array(verts)
  }, [])

  return (
    <group position={[0, -22, 0]}>
      {NODE_POSITIONS.map((pos, i) => (
        <Float key={i} speed={1 + (i % 3) * 0.3} floatIntensity={0.3 + (i % 2) * 0.2}>
          <mesh position={pos}>
            <sphereGeometry args={[0.1 + (i % 3) * 0.04, 16, 16]} />
            <meshStandardMaterial
              color={NODE_COLORS[i % 3]}
              emissive={NODE_COLORS[i % 3]}
              emissiveIntensity={0.9}
            />
          </mesh>
        </Float>
      ))}
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#e8729a" transparent opacity={0.13} />
      </lineSegments>
      <pointLight color="#e8729a" intensity={3} distance={18} />
    </group>
  )
}

// ── Projects scene: abstract wireframe sculptures (Y = -34) ───────────────────
function ProjectsScene() {
  const shapes: { pos: [number, number, number]; color: string; speed: number }[] = [
    { pos: [-3.5, 1.5, -2],  color: '#e8729a', speed: 1.2 },
    { pos: [3.5,  1,   -1],  color: '#ffd0e0', speed: 0.9 },
    { pos: [0,   -1.5, -3],  color: '#c0487a', speed: 1.5 },
    { pos: [-4,  -1.5, -0.5],color: '#e8729a', speed: 1.1 },
    { pos: [4,   -2,   -2],  color: '#ffd0e0', speed: 0.8 },
  ]

  return (
    <group position={[0, -34, 0]}>
      {shapes.map(({ pos, color, speed }, i) => (
        <WireShape
          key={i}
          position={pos}
          color={color}
          speed={speed}
          floatIntensity={0.4 + (i % 3) * 0.15}
          geometry={
            i === 0 ? <torusKnotGeometry args={[0.9, 0.3, 128, 16]} /> :
            i === 1 ? <octahedronGeometry args={[1.5, 0]} /> :
            i === 2 ? <torusKnotGeometry args={[0.7, 0.25, 100, 16, 3, 5]} /> :
            i === 3 ? <dodecahedronGeometry args={[1.2, 0]} /> :
                      <torusGeometry args={[1.2, 0.35, 16, 32]} />
          }
        />
      ))}
      <pointLight color="#e8729a" intensity={3.5} distance={20} />
    </group>
  )
}

// ── Experience scene: 3D timeline (Y = -46) ───────────────────────────────────
function OrbitalRing({ y, radius, index }: { y: number; radius: number; index: number }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((s) => {
    ref.current.rotation.z = s.clock.elapsedTime * 0.4 + index * 1.2
    ref.current.rotation.x = Math.PI / 2 + Math.sin(s.clock.elapsedTime * 0.2 + index) * 0.3
  })
  return (
    <mesh ref={ref} position={[0, y, 0]}>
      <torusGeometry args={[radius, 0.012, 8, 48]} />
      <meshBasicMaterial color="#ffd0e0" transparent opacity={0.22} />
    </mesh>
  )
}

function ExperienceScene() {
  const milestones = [-2.5, -0.5, 1.5, 3.5]
  return (
    <group position={[0, -46, 0]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 8, 8]} />
        <meshStandardMaterial color="#e8729a" emissive="#e8729a" emissiveIntensity={0.8} />
      </mesh>
      {milestones.map((y, i) => (
        <Float key={i} floatIntensity={0.18} speed={1.4}>
          <mesh position={[0, y, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#e8729a" emissive="#e8729a" emissiveIntensity={1.8} />
          </mesh>
        </Float>
      ))}
      {milestones.map((y, i) => (
        <OrbitalRing key={i} y={y} radius={0.5 + i * 0.15} index={i} />
      ))}
      <pointLight color="#e8729a" intensity={2.5} distance={15} />
    </group>
  )
}

// ── Contact scene: pulsing core + orbiting particles (Y = -58) ───────────────
function ContactScene() {
  const orbitRef = useRef<THREE.Group>(null!)
  const coreRef  = useRef<THREE.Mesh>(null!)

  const orbitPositions = useMemo<[number, number, number][]>(() =>
    Array.from({ length: 80 }, (_, i) => {
      const theta = (i / 80) * Math.PI * 2
      const phi   = Math.acos(2 * (i / 80) - 1)
      const r     = 2 + Math.sin(i * 0.7) * 0.6
      return [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]
    }), [])

  useFrame((s) => {
    const t = s.clock.elapsedTime
    orbitRef.current.rotation.y = t * 0.18
    orbitRef.current.rotation.x = Math.sin(t * 0.28) * 0.5
    const pulse = 1 + Math.sin(t * 2) * 0.08
    coreRef.current.scale.setScalar(pulse)
  })

  return (
    <group position={[0, -58, 0]}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color="#e8729a" emissive="#e8729a" emissiveIntensity={2.5} />
      </mesh>
      <group ref={orbitRef}>
        {orbitPositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.04 + (i % 4) * 0.008, 8, 8]} />
            <meshBasicMaterial color={i % 3 === 0 ? '#ffd0e0' : '#e8729a'} />
          </mesh>
        ))}
      </group>
      <pointLight color="#e8729a" intensity={8} distance={22} />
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
      <ambientLight intensity={0.15} color="#2a0015" />
      <CameraRig scrollRef={scrollRef} />
      <Stars />
      <Petals />
      <Suspense fallback={null}>
        <VideoBackground scrollRef={scrollRef} />
      </Suspense>
      <HeroScene scrollRef={scrollRef} />
      <AboutScene />
      <SkillsScene />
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
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <SceneInner />
      </Suspense>
    </Canvas>
  )
}
