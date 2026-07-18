import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei'
import { MathUtils, TextureLoader } from 'three'
import artworks from '../data/artworks.json'

// A minimal virtual exhibition room: floor, back wall, and a ring of floating
// picture frames the visitor can orbit around. Frames use artwork textures and
// lighting for a more immersive gallery experience.

function Frame({ position, rotationY, color, image }) {
  const texture = useLoader(TextureLoader, image)

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Outer frame */}
      <mesh castShadow>
        <boxGeometry args={[1.4, 1.9, 0.08]} />
        <meshStandardMaterial color="#111111" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Canvas surface */}
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[1.2, 1.7]} />
        <meshStandardMaterial
          color={texture ? '#ffffff' : color}
          emissive={texture ? '#ffffff' : color}
          emissiveIntensity={texture ? 0.02 : 0.15}
          map={texture}
        />
      </mesh>
      {/* Small brass plaque light */}
      <pointLight position={[0, -1.1, 0.6]} intensity={0.6} color={color} distance={2.5} />
    </group>
  )
}

function Room({ scrollProgress }) {
  const roomRef = useRef()
  const floorRef = useRef()
  const palette = ['#D4AF37', '#A855F7', '#3B82F6', '#D4AF37', '#A855F7', '#3B82F6']
  const radius = 4.2
  const count = 6
  // track a manual offset added by horizontal wheel interaction
  const manualOffset = useRef(0)

  useFrame(() => {
    if (!roomRef.current || !scrollProgress) return
    const t = scrollProgress.get()
    // apply manual offset (in radians) to make horizontal wheel feel snappy
    // decay the manual offset over time for smoothness
    manualOffset.current *= 0.92
    const offset = manualOffset.current

    const targetRotation = MathUtils.lerp(roomRef.current.rotation.y, t * 0.35 - 0.15 + offset, 0.08)
    const targetY = MathUtils.lerp(roomRef.current.position.y, t * -2 + 0.45, 0.12)

    roomRef.current.rotation.y = targetRotation
    roomRef.current.position.y = targetY
  })

  return (
    <group ref={roomRef}>
      {/* Floor */}
      <mesh ref={floorRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]} receiveShadow>
        <circleGeometry args={[9, 64]} />
        <meshStandardMaterial color="#0B0B0B" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Back ambient wall ring */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[9, 9, 8, 64, 1, true]} />
        <meshStandardMaterial color="#050505" side={2} roughness={1} />
      </mesh>

      {/* Floating frames arranged in a circle */}
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2
        const x = Math.sin(angle) * radius
        const z = Math.cos(angle) * radius
        return (
          <Float key={i} speed={1.2} floatIntensity={0.4} rotationIntensity={0.05}>
            <Frame
              position={[x, 0, z]}
              rotationY={angle + Math.PI}
              color={palette[i % palette.length]}
              image={artworks[i]?.image}
            />
          </Float>
        )
      })}

      <ContactShadows position={[0, -1.89, 0]} opacity={0.5} scale={12} blur={2} far={4} />
    </group>
  )
}

export default function ExhibitionRoomCanvas({ scrollProgress }) {
  return (
    <Canvas shadows camera={{ position: [0, 0.6, 7.5], fov: 50 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.25} />
        <spotLight position={[0, 8, 0]} angle={0.5} intensity={1.2} color="#D4AF37" castShadow />
        <Room scrollProgress={scrollProgress} />
        <Environment preset="night" />
        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Suspense>
    </Canvas>
  )
}
