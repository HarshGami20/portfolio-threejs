'use client'

import { useState, useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, Eye } from 'lucide-react'
import { Scene } from '@/components/canvas/scene'
import { HeroScene } from '@/components/canvas/hero-scene'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/types'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [show3D, setShow3D] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const { setCursorMode } = useAppStore()

  // Mouse tracking for tilt effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-300, 300], [15, -15])
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15])

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    mouseX.set(event.clientX - centerX)
    mouseY.set(event.clientY - centerY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
    setCursorMode('default')
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    setCursorMode('link-hover')
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <Card className="relative overflow-hidden bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-brand-500/20">
          {/* 3D Preview Overlay */}
          {show3D && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 bg-black/80 rounded-lg"
            >
              <div className="w-full h-full">
                <Scene
                  camera={{ fov: 60, position: [0, 0, 5] }}
                  effects={{ bloom: true, depthOfField: false }}
                  className="w-full h-full"
                >
                  <HeroScene mousePosition={{ x: 0, y: 0 }} />
                </Scene>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 z-20"
                onClick={() => setShow3D(false)}
              >
                ✕
              </Button>
            </motion.div>
          )}

          {/* Project Cover Image */}
          <div className="relative h-48 overflow-hidden rounded-t-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-purple-500/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* 3D Preview Button */}
            {project.model && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 left-4 z-20 bg-black/50 hover:bg-black/70 text-white"
                onClick={() => setShow3D(true)}
              >
                <Eye className="w-4 h-4 mr-2" />
                3D View
              </Button>
            )}

            {/* Project Year */}
            <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm font-medium">
              {project.year}
            </div>

            {/* Project Title Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-xl font-bold text-white mb-2">
                {project.name}
              </h3>
              <p className="text-white/90 text-sm line-clamp-2">
                {project.summary}
              </p>
            </div>
          </div>

          <CardHeader className="pb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                {project.role}
              </span>
              <span className="text-sm text-muted-foreground">
                {project.duration}
              </span>
            </div>
          </CardHeader>

          <CardContent className="pb-4">
            {/* Project Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.slice(0, 4).map((tag, tagIndex) => (
                <Badge
                  key={tagIndex}
                  variant="secondary"
                  className="text-xs px-2 py-1"
                >
                  {tag}
                </Badge>
              ))}
              {project.tags.length > 4 && (
                <Badge variant="outline" className="text-xs px-2 py-1">
                  +{project.tags.length - 4}
                </Badge>
              )}
            </div>

            {/* Project Description */}
            <p className="text-sm text-muted-foreground line-clamp-3">
              {project.longDescription}
            </p>
          </CardContent>

          <CardFooter className="pt-0">
            <div className="flex gap-2 w-full">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => window.open(project.repoUrl, '_blank')}
              >
                <Github className="w-4 h-4 mr-2" />
                Code
              </Button>
              <Button
                variant="default"
                size="sm"
                className="flex-1"
                onClick={() => window.open(project.liveUrl, '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Live
              </Button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  )
}
