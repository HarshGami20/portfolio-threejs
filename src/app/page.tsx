"use client"

import { Suspense } from 'react'
import { Scene } from '@/components/canvas/scene'
import { HeroScene } from '@/components/canvas/hero-scene'
import { ProjectCard } from '@/components/cards/project-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FadeIn } from '@/components/motion/fade-in'
import { StaggerList, StaggerItem } from '@/components/motion/stagger-list'
import { ArrowRight, Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import projectsData from '@/data/projects.json'
import type { Project } from '@/lib/types'

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 3) as Project[]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        <div className="absolute inset-0 z-0">
          <Scene
            camera={{ fov: 60, position: [0, 0, 8] }}
            effects={{ bloom: true, depthOfField: true }}
            className="w-full h-full"
          >
            <HeroScene mousePosition={{ x: 0, y: 0 }} />
          </Scene>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="space-y-6">
            {/* Greeting */}
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span>Hello, I'm</span>
            </div>

            {/* Name */}
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="gradient-text">Your Name</span>
            </h1>

            {/* Title */}
            <h2 className="text-2xl md:text-3xl text-muted-foreground font-medium">
              Full Stack Developer & 3D Enthusiast
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I create immersive web experiences and scalable applications using modern technologies like Next.js, Three.js, and TypeScript.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-brand-500 to-purple-500 hover:from-brand-600 hover:to-purple-600 text-white px-8 py-3 text-lg"
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg border-2"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4 pt-8">
              <Button variant="ghost" size="sm" className="rounded-full p-3">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full p-3">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full p-3">
                <Mail className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Technologies I Work With
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From frontend frameworks to 3D graphics, I use cutting-edge tools to bring ideas to life.
            </p>
          </FadeIn>

          <StaggerList className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Next.js', category: 'framework' },
              { name: 'React', category: 'framework' },
              { name: 'Three.js', category: '3d' },
              { name: 'TypeScript', category: 'language' },
              { name: 'Node.js', category: 'runtime' },
              { name: 'PostgreSQL', category: 'database' },
              { name: 'Tailwind CSS', category: 'styling' },
              { name: 'Framer Motion', category: 'animation' },
            ].map((skill, index) => (
              <StaggerItem key={skill.name}>
                <div className="text-center p-6 rounded-lg bg-card hover:bg-card/80 transition-colors">
                  <Badge
                    variant={skill.category === 'framework' ? 'framework' : skill.category === '3d' ? 'tech' : 'tool'}
                    className="mb-3"
                  >
                    {skill.name}
                  </Badge>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="work" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here are some of my recent works showcasing different technologies and approaches.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <FadeIn direction="up" className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-3 text-lg"
              onClick={() => window.location.href = '/work'}
            >
              View All Projects
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              I'm passionate about creating exceptional digital experiences that combine beautiful design with powerful functionality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-3 text-lg"
                onClick={() => window.location.href = '/about'}
              >
                Learn More About Me
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg"
                onClick={() => window.location.href = '/contact'}
              >
                Start a Conversation
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
