"use client"

import { Suspense } from 'react'
import { ProjectCard } from '@/components/cards/project-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { FadeIn } from '@/components/motion/fade-in'
import { StaggerList, StaggerItem } from '@/components/motion/stagger-list'
import { Search, Filter, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import projectsData from '@/data/projects.json'
import type { Project } from '@/lib/types'

export default function WorkPage() {
  const allProjects = projectsData as Project[]
  
  // Get unique tags and years for filtering
  const allTags = Array.from(new Set(allProjects.flatMap(project => project.tags)))
  const allYears = Array.from(new Set(allProjects.map(project => project.year))).sort((a, b) => b.localeCompare(a))

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-6xl mx-auto text-center">
          <FadeIn direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              My <span className="gradient-text">Work</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A collection of projects showcasing my skills in web development, 3D graphics, 
              and creating exceptional user experiences.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Filters and Search */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              {/* Search */}
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search projects..."
                  className="pl-10 pr-4 py-2"
                />
              </div>

              {/* Filter Tags */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  All
                </Badge>
                {allTags.slice(0, 8).map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
                {allTags.length > 8 && (
                  <Badge variant="outline" className="cursor-pointer">
                    +{allTags.length - 8}
                  </Badge>
                )}
              </div>
            </div>

            {/* Year Filter */}
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                All Years
              </Badge>
              {allYears.map((year) => (
                <Badge
                  key={year}
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                >
                  {year}
                </Badge>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, index) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
          </StaggerList>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {allProjects.length}
              </div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {allTags.length}
              </div>
              <div className="text-muted-foreground">Technologies Used</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {allYears.length}
              </div>
              <div className="text-muted-foreground">Years of Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {allProjects.filter(p => p.model).length}
              </div>
              <div className="text-muted-foreground">3D Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your ideas to life with cutting-edge technology and exceptional design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-3 text-lg bg-gradient-to-r from-brand-500 to-purple-500 hover:from-brand-600 hover:to-purple-600"
                onClick={() => window.location.href = '/contact'}
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg"
                onClick={() => window.location.href = '/about'}
              >
                Learn More About Me
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
