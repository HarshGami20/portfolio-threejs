export interface Project {
  id: string
  name: string
  slug: string
  year: string
  summary: string
  longDescription: string
  tags: string[]
  cover: string
  gallery: string[]
  repoUrl: string
  liveUrl: string
  model?: string
  role: string
  duration: string
  teamSize: number
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string
  bullets: string[]
  technologies: string[]
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  quote: string
  avatar: string
  rating: number
  project: string
}

export interface NavItem {
  label: string
  href: string
  description: string
}

export interface ContactForm {
  name: string
  email: string
  message: string
}

export interface Theme {
  mode: 'light' | 'dark'
  accent: string
}

export interface CursorMode {
  mode: 'default' | 'link-hover' | 'accent' | 'text'
}

export interface ScrollProgress {
  progress: number
  direction: 'up' | 'down'
}

export interface MousePosition {
  x: number
  y: number
}

export interface AnimationState {
  isVisible: boolean
  hasAnimated: boolean
}

export interface ThreeScene {
  camera: {
    position: [number, number, number]
    fov: number
    near: number
    far: number
  }
  renderer: {
    antialias: boolean
    shadowMap: boolean
    pixelRatio: number
  }
  postprocessing: {
    bloom: boolean
    depthOfField: boolean
    ssao: boolean
  }
}
