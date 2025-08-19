import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Navigation } from '@/components/navigation/navigation'
import { Footer } from '@/components/navigation/footer'
import { CustomCursor } from '@/components/cursor/custom-cursor'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: '%s | Portfolio',
    default: 'Portfolio - Full Stack Developer & 3D Enthusiast',
  },
  description: 'Full Stack Developer specializing in Next.js, Three.js, and modern web technologies. Creating immersive 3D web experiences and scalable applications.',
  keywords: [
    'Full Stack Developer',
    'Next.js',
    'Three.js',
    'React',
    'TypeScript',
    'Web Development',
    '3D Web',
    'Portfolio',
  ],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: 'Your Name',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://your-portfolio.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-portfolio.com',
    title: 'Portfolio - Full Stack Developer & 3D Enthusiast',
    description: 'Full Stack Developer specializing in Next.js, Three.js, and modern web technologies.',
    siteName: 'Portfolio',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio - Full Stack Developer & 3D Enthusiast',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio - Full Stack Developer & 3D Enthusiast',
    description: 'Full Stack Developer specializing in Next.js, Three.js, and modern web technologies.',
    images: ['/og.png'],
    creator: '@yourusername',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <div className="relative min-h-screen bg-background text-foreground">
              {/* Skip to content link for accessibility */}
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                Skip to content
              </a>

              {/* Navigation */}
              <Navigation />

              {/* Main content */}
              <main id="main-content" className="relative">
                {children}
              </main>

              {/* Footer */}
              <Footer />

              {/* Custom cursor */}
              <CustomCursor />

              {/* Analytics */}
              <Analytics />
            </div>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
