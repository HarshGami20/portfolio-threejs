import { z } from 'zod'

// Contact form validation schema
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  
  email: z
    .string()
    .email('Please enter a valid email address')
    .min(5, 'Email must be at least 5 characters')
    .max(100, 'Email must be less than 100 characters'),
  
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Project validation schema
export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  year: z.string(),
  summary: z.string(),
  longDescription: z.string(),
  tags: z.array(z.string()),
  cover: z.string(),
  gallery: z.array(z.string()),
  repoUrl: z.string().url(),
  liveUrl: z.string().url(),
  model: z.string().optional(),
  role: z.string(),
  duration: z.string(),
  teamSize: z.number(),
})

export type ProjectData = z.infer<typeof projectSchema>

// Experience validation schema
export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  period: z.string(),
  location: z.string(),
  description: z.string(),
  bullets: z.array(z.string()),
  technologies: z.array(z.string()),
})

export type ExperienceData = z.infer<typeof experienceSchema>

// Testimonial validation schema
export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string(),
  quote: z.string(),
  avatar: z.string(),
  rating: z.number().min(1).max(5),
  project: z.string(),
})

export type TestimonialData = z.infer<typeof testimonialSchema>

// Navigation validation schema
export const navSchema = z.object({
  label: z.string(),
  href: z.string(),
  description: z.string(),
})

export type NavData = z.infer<typeof navSchema>

// Theme validation schema
export const themeSchema = z.object({
  mode: z.enum(['light', 'dark']),
  accent: z.string(),
})

export type ThemeData = z.infer<typeof themeSchema>

// Cursor mode validation schema
export const cursorModeSchema = z.object({
  mode: z.enum(['default', 'link-hover', 'accent', 'text']),
})

export type CursorModeData = z.infer<typeof cursorModeSchema>
