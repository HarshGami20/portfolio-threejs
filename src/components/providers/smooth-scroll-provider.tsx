'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useAppStore } from '@/lib/store'

interface SmoothScrollProviderProps {
  children: React.ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const { setScrollProgress } = useAppStore()

  useEffect(() => {
    // Initialize Lenis
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    // RAF loop
    function raf(time: number) {
      lenisRef.current?.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Scroll progress tracking
    lenisRef.current.on('scroll', (e: any) => {
      const progress = e.progress
      const direction = e.direction
      setScrollProgress({ progress, direction })
    })

    // Cleanup
    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
      }
    }
  }, [setScrollProgress])

  return <>{children}</>
}
