import { DefaultSeoProps } from 'next-seo'

const config: DefaultSeoProps = {
  titleTemplate: '%s | Portfolio',
  defaultTitle: 'Portfolio - Full Stack Developer & 3D Enthusiast',
  description: 'Full Stack Developer specializing in Next.js, Three.js, and modern web technologies. Creating immersive 3D web experiences and scalable applications.',
  canonical: 'https://your-portfolio.com',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-portfolio.com',
    siteName: 'Portfolio',
    title: 'Portfolio - Full Stack Developer & 3D Enthusiast',
    description: 'Full Stack Developer specializing in Next.js, Three.js, and modern web technologies.',
    images: [
      {
        url: 'https://your-portfolio.com/og.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio - Full Stack Developer & 3D Enthusiast',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    handle: '@yourusername',
    site: '@yourusername',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'theme-color',
      content: '#3b82f6',
    },
    {
      name: 'msapplication-TileColor',
      content: '#3b82f6',
    },
  ],
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
      sizes: '180x180',
    },
    {
      rel: 'icon',
      href: '/favicon-32x32.png',
      sizes: '32x32',
      type: 'image/png',
    },
    {
      rel: 'icon',
      href: '/favicon-16x16.png',
      sizes: '16x16',
      type: 'image/png',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
  ],
}

export default config
