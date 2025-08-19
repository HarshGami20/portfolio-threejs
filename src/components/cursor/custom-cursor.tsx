'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const { cursorMode, mousePosition } = useAppStore()
  
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 700 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY])

  const cursorVariants = {
    default: {
      width: 20,
      height: 20,
      backgroundColor: 'rgba(59, 130, 246, 0.5)',
      border: '2px solid rgba(59, 130, 246, 0.8)',
    },
    'link-hover': {
      width: 60,
      height: 60,
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      border: '2px solid rgba(59, 130, 246, 0.6)',
    },
    accent: {
      width: 40,
      height: 40,
      backgroundColor: 'rgba(168, 85, 247, 0.3)',
      border: '2px solid rgba(168, 85, 247, 0.7)',
    },
    text: {
      width: 8,
      height: 20,
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
      border: 'none',
    },
  }

  if (!isVisible) return null

  return (
    <motion.div
      className={cn(
        'fixed top-0 left-0 pointer-events-none z-50 rounded-full mix-blend-difference',
        'will-change-transform'
      )}
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: '-50%',
        translateY: '-50%',
      }}
      variants={cursorVariants}
      animate={cursorMode.mode}
      transition={{
        type: 'spring',
        damping: 25,
        stiffness: 700,
      }}
    />
  )
}
