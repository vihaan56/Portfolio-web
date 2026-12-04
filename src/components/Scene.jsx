import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'

function supportsWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function CosmicFallback({ label = 'Cosmic nebula background' }) {
  return (
    <div className="scene-fallback" aria-label={label}>
      <div className="scene-fallback-orb orb-blue" />
      <div className="scene-fallback-orb orb-violet" />
      <div className="scene-fallback-ring ring-a" />
      <div className="scene-fallback-ring ring-b" />
    </div>
  )
}

function ShootingStars({ reducedMotion, isMobile }) {
  const count = isMobile ? 2 : 3
  const refs = useRef([])
  const stateRef = useRef(
    Array.from({ length: count }, (_, idx) => ({
      active: false,
      timer: 1.8 + idx * 3.1,
      progress: 0,
      duration: 1.05 + idx * 0.15,
      start: new THREE.Vector3(),
      end: new THREE.Vector3(),
    }))
  )

  useFrame((_, delta) => {
    if (reducedMotion) return
    const clampedDelta = Math.min(delta, 0.05)

    stateRef.current.forEach((star, i) => {
      const mesh = refs.current[i]
      if (!mesh) return

      if (!star.active) {
        star.timer -= clampedDelta
        mesh.visible = false
        if (star.timer <= 0) {
          star.active = true
          star.progress = 0
          const startX = THREE.MathUtils.randFloat(-8, 4)
          const startY = THREE.MathUtils.randFloat(2.5, 6.5)
          const startZ = THREE.MathUtils.randFloat(-9, -4)
          star.start.set(startX, startY, startZ)
          star.end.set(startX + THREE.MathUtils.randFloat(5.5, 8.5), startY - THREE.MathUtils.randFloat(3.5, 5.5), startZ + 1.5)
          mesh.lookAt(star.end)
          mesh.visible = true
        }
        return
      }

      star.progress += clampedDelta / star.duration
      if (star.progress >= 1) {
        star.active = false
        star.timer = THREE.MathUtils.randFloat(4.2, 8.5)
        mesh.visible = false
        return
      }

      mesh.position.lerpVectors(star.start, star.end, star.progress)
      const fade = Math.sin(star.progress * Math.PI)
      mesh.material.opacity = fade * 0.85
      mesh.scale.set(1, 1, 0.7 + fade * 0.8)
    })
  })

  if (reducedMotion) return null

  return (
    <group>
      {Array.from({ length: count }).map((_, index) => (
        <mesh
          key={index}
          ref={(el) => {
            refs.current[index] = el
          }}
          visible={false}
        >
          <cylinderGeometry args={[0.008, 0.025, 1.35, 6]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? '#93C5FD' : '#C4B5FD'}
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function EnergyCore({ pointerRef, scrollRef, isMobile, reducedMotion }) {
  const rootRef = useRef()
  const outerLatticeRef = useRef()
  const innerCoreRef = useRef()
  const ringARef = useRef()
  const ringBRef = useRef()
  const ringCRef = useRef()
  const satARef = useRef()
  const satBRef = useRef()
  const auraRef = useRef()

  const { viewport } = useThree()

  const baseAnchor = useMemo(() => {
    if (isMobile || viewport.width < 6.4) {
      return { x: 0, y: -0.35, z: -0.8, scale: 0.72 }
    }
    return { x: Math.min(viewport.width * 0.23, 2.35), y: 0.05, z: 0, scale: 1 }
  }, [isMobile, viewport.width])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scroll = scrollRef.current
    const pointer = pointerRef.current

    if (rootRef.current) {
      // Smooth transition across page sections: hero right anchor -> deeper centered cosmic backdrop
      const heroTransition = THREE.MathUtils.clamp(scroll * 3.4, 0, 1)
      const targetX = THREE.MathUtils.lerp(baseAnchor.x, -baseAnchor.x * 0.45 * Math.sin(scroll * Math.PI * 1.6), heroTransition)
      const targetY = THREE.MathUtils.lerp(baseAnchor.y, -0.15 + Math.sin(scroll * Math.PI * 2) * 0.25, heroTransition)
      const targetZ = THREE.MathUtils.lerp(baseAnchor.z, -2.1 - scroll * 1.4, heroTransition)
      const targetScale = THREE.MathUtils.lerp(baseAnchor.scale, baseAnchor.scale * 0.78, heroTransition)

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX + pointer.x * 0.22, 0.045)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY + pointer.y * 0.18, 0.045)
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, 0.045)
      rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.05))

      const targetRotX = pointer.y * 0.22 + scroll * 0.95
      const targetRotZ = -pointer.x * 0.16
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.04)
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetRotZ, 0.04)
    }

    if (reducedMotion) return

    const t = state.clock.elapsedTime

    if (outerLatticeRef.current) {
      outerLatticeRef.current.rotation.y += dt * 0.18
      outerLatticeRef.current.rotation.x += dt * 0.06
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.34
      innerCoreRef.current.rotation.z += dt * 0.15
      const pulse = 1 + Math.sin(t * 1.8) * 0.035
      innerCoreRef.current.scale.setScalar(pulse)
    }

    if (auraRef.current) {
      const auraPulse = 1 + Math.sin(t * 1.2) * 0.05
      auraRef.current.scale.setScalar(auraPulse)
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.22
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.15
      ringBRef.current.rotation.y += dt * 0.06
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z += dt * 0.1
      ringCRef.current.rotation.x += dt * 0.04
    }

    if (satARef.current) {
      const angleA = t * 0.75
      satARef.current.position.set(Math.cos(angleA) * 2.1, Math.sin(angleA) * 2.1, 0)
    }
    if (satBRef.current) {
      const angleB = -t * 0.52 + 1.4
      satBRef.current.position.set(Math.cos(angleB) * 2.5, Math.sin(angleB) * 2.5, 0)
    }
  })

  const coreContent = (
    <>
      {/* Inner luminous plasma core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.78, 2]} />
        <meshStandardMaterial
          color="#1E3A8A"
          emissive="#4F46E5"
          emissiveIntensity={1.55}
          roughness={0.18}
          metalness={0.85}
        />
      </mesh>

      {/* Translucent mid glass shell */}
      <mesh scale={1.06}>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshPhysicalMaterial
          color="#1D4ED8"
          emissive="#2563EB"
          emissiveIntensity={0.35}
          roughness={0.12}
          metalness={0.25}
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Outer geometric wireframe energy lattice */}
      <mesh ref={outerLatticeRef}>
        <icosahedronGeometry args={[1.38, 2]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#60A5FA"
          emissiveIntensity={0.85}
          roughness={0.25}
          metalness={0.8}
          wireframe
        />
      </mesh>

      {/* Soft atmospheric halo */}
      <mesh ref={auraRef}>
        <sphereGeometry args={[1.72, 24, 24]} />
        <meshBasicMaterial
          color="#4F46E5"
          transparent
          opacity={0.075}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Orbital Ring 1 — Electric Blue + Satellite Node */}
      <group rotation={[1.15, 0.25, 0.15]}>
        <group ref={ringARef}>
          <mesh>
            <torusGeometry args={[2.1, 0.014, 12, 140]} />
            <meshBasicMaterial color="#60A5FA" transparent opacity={0.85} />
          </mesh>
          <mesh ref={satARef}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color="#93C5FD" />
          </mesh>
        </group>
      </group>

      {/* Orbital Ring 2 — Violet + Satellite Node */}
      <group rotation={[0.42, 0.85, -0.35]}>
        <group ref={ringBRef}>
          <mesh>
            <torusGeometry args={[2.5, 0.01, 10, 140]} />
            <meshBasicMaterial color="#A78BFA" transparent opacity={0.55} />
          </mesh>
          <mesh ref={satBRef}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshBasicMaterial color="#DDD6FE" />
          </mesh>
        </group>
      </group>

      {/* Orbital Ring 3 — Wide Outer Midnight Ring */}
      <group rotation={[-0.78, 0.3, 0.65]}>
        <mesh ref={ringCRef}>
          <torusGeometry args={[2.95, 0.006, 8, 160]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.32} />
        </mesh>
      </group>

      <pointLight position={[1.8, 1.2, 2.2]} intensity={3.2} distance={8} color="#60A5FA" />
      <pointLight position={[-1.8, -1.4, -1.2]} intensity={2.1} distance={8} color="#8B5CF6" />
    </>
  )

  return (
    <group ref={rootRef} position={[baseAnchor.x, baseAnchor.y, baseAnchor.z]} scale={baseAnchor.scale}>
      {reducedMotion ? (
        <group>{coreContent}</group>
      ) : (
        <Float speed={1.35} rotationIntensity={0.14} floatIntensity={0.28}>
          {coreContent}
        </Float>
      )}
    </group>
  )
}

function CameraRig({ pointerRef, scrollRef, reducedMotion }) {
  useFrame(({ camera }) => {
    const scroll = scrollRef.current
    const pointer = pointerRef.current
    const targetX = reducedMotion ? 0 : pointer.x * 0.28
    const targetY = reducedMotion ? 0 : pointer.y * 0.2 - scroll * 0.55
    const targetZ = 6.8 + scroll * 1.15

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04)
    camera.lookAt(0, -scroll * 0.2, 0)
  })
  return null
}

function UniverseContent({ pointerRef, scrollRef, isMobile, reducedMotion }) {
  const starCount = isMobile ? 1100 : 2200
  const nearSparkles = isMobile ? 35 : 70
  const farSparkles = isMobile ? 25 : 55

  return (
    <>
      <color attach="background" args={['#050509']} />
      <fog attach="fog" args={['#050509', 8, 28]} />
      <ambientLight intensity={0.45} color="#93C5FD" />
      <directionalLight position={[5, 6, 4]} intensity={1.1} color="#818CF8" />

      <Stars
        radius={85}
        depth={55}
        count={starCount}
        factor={2.8}
        saturation={0.2}
        fade
        speed={reducedMotion ? 0 : 0.35}
      />

      <Sparkles
        count={nearSparkles}
        scale={[14, 9, 6]}
        size={1.9}
        speed={reducedMotion ? 0 : 0.22}
        opacity={0.65}
        color="#60A5FA"
      />
      <Sparkles
        count={farSparkles}
        scale={[18, 12, 12]}
        size={1.2}
        speed={reducedMotion ? 0 : 0.14}
        opacity={0.4}
        color="#A78BFA"
      />

      <ShootingStars reducedMotion={reducedMotion} isMobile={isMobile} />

      <EnergyCore
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <CameraRig pointerRef={pointerRef} scrollRef={scrollRef} reducedMotion={reducedMotion} />

      {/* Local procedural lighting environment (no external HDR network fetches) */}
      <Environment resolution={64}>
        <Lightformer form="ring" intensity={2} color="#60A5FA" position={[0, 4, -4]} scale={8} />
        <Lightformer form="circle" intensity={1.5} color="#8B5CF6" position={[-5, -2, 3]} scale={5} />
        <Lightformer form="rect" intensity={1.2} color="#E0E7FF" position={[4, 2, 4]} scale={[4, 2, 1]} />
      </Environment>
    </>
  )
}

export default function Scene() {
  const reducedMotion = useReducedMotionSafe()
  const [webglReady, setWebglReady] = useState(() => supportsWebGL())
  const [contextLost, setContextLost] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  const pointerRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    const onPointerMove = (event) => {
      if (reducedMotion) return
      const nx = (event.clientX / window.innerWidth) * 2 - 1
      const ny = -(event.clientY / window.innerHeight) * 2 + 1
      pointerRef.current.x = nx
      pointerRef.current.y = ny
    }

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      scrollRef.current = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1)
    }

    onResize()
    onScroll()

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reducedMotion])

  if (!webglReady || contextLost) {
    return <CosmicFallback />
  }

  return (
    <SceneErrorBoundary fallback={<CosmicFallback />}>
      <div className="universe-canvas" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 6.8], fov: 42 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.6]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            alpha: false,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement
            const handleLost = (e) => {
              e.preventDefault()
              setContextLost(true)
            }
            const handleRestored = () => {
              setContextLost(false)
              setWebglReady(true)
            }
            canvas.addEventListener('webglcontextlost', handleLost, false)
            canvas.addEventListener('webglcontextrestored', handleRestored, false)
          }}
        >
          <UniverseContent
            pointerRef={pointerRef}
            scrollRef={scrollRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  )
}
