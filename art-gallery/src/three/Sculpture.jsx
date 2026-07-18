import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'

// The hero's signature 3D object: a slowly rotating, distorting gold/violet
// torus-knot that reacts gently to time. Wrapped in Float for ambient drift.
function Knot() {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.15
    ref.current.rotation.y += delta * 0.22
  })

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.6}>
        <torusKnotGeometry args={[1, 0.32, 220, 32]} />
        <MeshDistortMaterial
          color="#D4AF37"
          emissive="#5b4416"
          roughness={0.15}
          metalness={0.9}
          distort={0.35}
          speed={1.8}
        />
      </mesh>
    </Float>
  )
}

export default function Sculpture() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#A855F7" />
        <pointLight position={[-5, -3, -5]} intensity={1.5} color="#3B82F6" />
        <spotLight position={[0, 6, 2]} angle={0.3} intensity={2} color="#D4AF37" />
        <Knot />
        <Sparkles count={60} scale={6} size={2} speed={0.3} color="#D4AF37" />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}
