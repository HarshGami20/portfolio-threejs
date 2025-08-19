import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme, CursorMode, MousePosition, ScrollProgress } from './types'

interface AppState {
  // Theme
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  
  // Cursor
  cursorMode: CursorMode
  setCursorMode: (mode: CursorMode['mode']) => void
  
  // Mouse tracking
  mousePosition: MousePosition
  setMousePosition: (position: MousePosition) => void
  
  // Scroll tracking
  scrollProgress: ScrollProgress
  setScrollProgress: (progress: ScrollProgress) => void
  
  // UI state
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  
  isCommandOpen: boolean
  setIsCommandOpen: (open: boolean) => void
  
  // Loading states
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  
  // Animations
  hasAnimated: boolean
  setHasAnimated: (animated: boolean) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Theme
      theme: {
        mode: 'dark',
        accent: 'brand'
      },
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => {
        const current = get().theme
        set({
          theme: {
            ...current,
            mode: current.mode === 'light' ? 'dark' : 'light'
          }
        })
      },
      
      // Cursor
      cursorMode: { mode: 'default' },
      setCursorMode: (mode) => set({ cursorMode: { mode } }),
      
      // Mouse tracking
      mousePosition: { x: 0, y: 0 },
      setMousePosition: (position) => set({ mousePosition: position }),
      
      // Scroll tracking
      scrollProgress: { progress: 0, direction: 'down' },
      setScrollProgress: (progress) => set({ scrollProgress: progress }),
      
      // UI state
      isMenuOpen: false,
      setIsMenuOpen: (open) => set({ isMenuOpen: open }),
      
      isCommandOpen: false,
      setIsCommandOpen: (open) => set({ isCommandOpen: open }),
      
      // Loading states
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
      
      // Animations
      hasAnimated: false,
      setHasAnimated: (animated) => set({ hasAnimated: animated }),
    }),
    {
      name: 'portfolio-storage',
      partialize: (state) => ({
        theme: state.theme,
        hasAnimated: state.hasAnimated,
      }),
    }
  )
)

// Selectors for better performance
export const useTheme = () => useAppStore((state) => state.theme)
export const useCursorMode = () => useAppStore((state) => state.cursorMode)
export const useMousePosition = () => useAppStore((state) => state.mousePosition)
export const useScrollProgress = () => useAppStore((state) => state.scrollProgress)
export const useUIState = () => useAppStore((state) => ({
  isMenuOpen: state.isMenuOpen,
  isCommandOpen: state.isCommandOpen,
  isLoading: state.isLoading,
  hasAnimated: state.hasAnimated,
}))
