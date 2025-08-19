'use client'

import { Canvas } from '@react-three/fiber'
import { 
  EffectComposer, 
  Bloom, 
  DepthOfField,
  Vignette 
} from '@react-three/postprocessing'
import { Environment } from '@react-three/drei/core/Environment'
import { AdaptiveDpr } from '@react-three/drei/core/AdaptiveDpr'
import { AdaptiveEvents } from '@react-three/drei/core/AdaptiveEvents'
import { Preload } from '@react-three/drei/core/Preload'
import { Suspense, useRef } from 'react'
import type { ReactElement } from 'react'
import { useAppStore } from '@/lib/store'

interface SceneProps {
  children: React.ReactNode
  className?: string
  camera?: {
    fov?: number
    position?: [number, number, number]
    near?: number
    far?: number
  }
  effects?: {
    bloom?: boolean
    depthOfField?: boolean
    vignette?: boolean
  }
  shadows?: boolean
  dpr?: number | [number, number]
}

export function Scene({
  children,
  className = '',
  camera = {
    fov: 45,
    position: [0, 1.5, 6],
    near: 0.1,
    far: 1000,
  },
  effects = {
    bloom: true,
    depthOfField: true,
    vignette: false,
  },
  shadows = true,
  dpr = [1, 2] as [number, number],
}: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useAppStore()
  const composerEffects: ReactElement[] = []

  if (effects.bloom) {
    composerEffects.push(
      <Bloom
        key="bloom"
        intensity={0.3}
        luminanceThreshold={0.8}
        luminanceSmoothing={0.9}
      />
    )
  }
  if (effects.depthOfField) {
    composerEffects.push(
      <DepthOfField
        key="dof"
        focusDistance={0}
        focalLength={0.02}
        bokehScale={2}
        height={480}
      />
    )
  }
  if (effects.vignette) {
    composerEffects.push(
      <Vignette
        key="vignette"
        darkness={0.5}
        offset={0.5}
      />
    )
  }

  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        ref={canvasRef}
        camera={{
          fov: camera.fov,
          position: camera.position,
          near: camera.near,
          far: camera.far,
        }}
        shadows={shadows}
        dpr={dpr}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(theme.mode === 'dark' ? '#0a0a0a' : '#ffffff')
          gl.shadowMap.enabled = shadows
          gl.shadowMap.type = 2 // PCFSoftShadowMap
        }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          
          {/* Environment */}
          <Environment preset="city" />
          
          {/* Scene content */}
          {children}
          
          {/* Post-processing effects */}
          <EffectComposer>
            {composerEffects}
          </EffectComposer>
          
          {/* Performance optimizations */}
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}
