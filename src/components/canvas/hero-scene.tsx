'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei/core/Float'
import { Sparkles } from '@react-three/drei/core/Sparkles'
import { AccumulativeShadows, RandomizedLight } from '@react-three/drei/core/AccumulativeShadows'
import * as THREE from 'three'

interface HeroSceneProps {
  mousePosition: { x: number; y: number }
}

export function HeroScene({ mousePosition }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRef = useRef<THREE.Mesh>(null)

  // Create animated floating objects
  const floatingObjects = useMemo(() => {
    const objects = []
    for (let i = 0; i < 8; i++) {
      objects.push({
        id: i,
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ] as [number, number, number],
        scale: Math.random() * 0.5 + 0.5,
        speed: Math.random() * 0.5 + 0.5,
      })
    }
    return objects
  }, [])

  // Animate objects
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1
    }

    // Parallax effect based on mouse position
    if (sphereRef.current) {
      sphereRef.current.position.x = mousePosition.x * 0.01
      sphereRef.current.position.y = -mousePosition.y * 0.01
    }

    // Rotate individual objects
    floatingObjects.forEach((obj, index) => {
      const mesh = groupRef.current?.children[index + 1] // +1 because first child is the main sphere
      if (mesh && mesh instanceof THREE.Mesh) {
        mesh.rotation.x += delta * obj.speed
        mesh.rotation.y += delta * obj.speed * 0.5
      }
    })
  })

  return (
    <group ref={groupRef}>
      {/* Main floating sphere */}
      <Float
        speed={2}
        rotationIntensity={0.5}
        floatIntensity={0.5}
        floatingRange={[-0.5, 0.5]}
      >
        <mesh
          ref={sphereRef}
          position={[0, 0, 0]}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#3b82f6"
            transparent
            opacity={0.8}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Floating geometric objects */}
      {floatingObjects.map((obj, index) => (
        <Float
          key={obj.id}
          speed={obj.speed}
          rotationIntensity={0.3}
          floatIntensity={0.3}
          floatingRange={[-0.3, 0.3]}
        >
          <mesh
            position={obj.position}
            rotation={obj.rotation}
            scale={obj.scale}
          >
            {index % 3 === 0 ? (
              <boxGeometry args={[0.5, 0.5, 0.5]} />
            ) : index % 3 === 1 ? (
              <sphereGeometry args={[0.3, 16, 16]} />
            ) : (
              <torusGeometry args={[0.3, 0.1, 8, 16]} />
            )}
            <meshStandardMaterial
              color={index % 2 === 0 ? "#8b5cf6" : "#06b6d4"}
              transparent
              opacity={0.6}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        </Float>
      )) }

      {/* Sparkles effect */}
      <Sparkles
        count={100}
        scale={10}
        size={2}
        speed={0.3}
        opacity={0.6}
        color="#3b82f6"
      />

      {/* Ambient particles */}
      <group position={[0, 0, -5]}>
        {Array.from({ length: 20 }).map((_, i) => (
          <mesh
            key={i}
            position={[
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 10,
            ]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
          </mesh>
        ))}
      </group>

      {/* Ground shadows */}
      <AccumulativeShadows
        temporal
        frames={60}
        alphaTest={0.85}
        opacity={0.8}
        scale={10}
        position={[0, -2, 0]}
      >
        <RandomizedLight
          amount={8}
          radius={5}
          ambient={0.5}
          intensity={1}
          position={[5, 5, -10]}
          bias={0.001}
        />
      </AccumulativeShadows>
    </group>
  )
}
