# Portfolio Website - Next.js + Three.js

A modern, production-ready portfolio website built with Next.js, Three.js, and cutting-edge web technologies. Features immersive 3D experiences, smooth animations, and a responsive design.

## ✨ Features

- **3D Hero Section** - Interactive Three.js scene with floating objects and parallax effects
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Framer Motion powered micro-interactions
- **Custom Cursor** - Interactive cursor with different modes
- **Theme Toggle** - Light/Dark mode with system preference detection
- **Smooth Scrolling** - Lenis-powered smooth scroll experience
- **SEO Optimized** - Built-in SEO with sitemap and OpenGraph support
- **TypeScript** - Full type safety throughout the application
- **Performance** - Optimized for Lighthouse 95+ scores

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **UI Components**: shadcn/ui
- **Smooth Scrolling**: Lenis
- **Icons**: Lucide React

## 📁 Project Structure

```
my-app/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── layout.tsx      # Root layout with providers
│   │   ├── page.tsx        # Home page
│   │   ├── work/           # Projects page
│   │   ├── about/          # About page
│   │   └── contact/        # Contact page
│   ├── components/         # Reusable components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── canvas/        # Three.js scene components
│   │   ├── motion/        # Framer Motion wrappers
│   │   ├── navigation/    # Navigation components
│   │   ├── forms/         # Form components
│   │   └── providers/     # Context providers
│   └── lib/               # Utilities and types
├── data/                  # JSON data files
├── public/                # Static assets
└── config files...
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your configuration:
   ```env
   SITE_URL=https://your-domain.com
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Configuration

### Personalization

1. **Update content in data files**:
   - `data/projects.json` - Your projects
   - `data/experience.json` - Work experience
   - `data/testimonials.json` - Client feedback
   - `data/nav.json` - Navigation structure

2. **Update metadata**:
   - `src/app/layout.tsx` - Site metadata
   - `next-seo.config.ts` - SEO configuration
   - `next-sitemap.js` - Sitemap settings

3. **Customize styling**:
   - `tailwind.config.ts` - Tailwind configuration
   - `src/app/globals.css` - Global styles

### 3D Models

Place your GLB/GLTF models in `public/models/` and reference them in your project data:

```json
{
  "model": "/models/your-model.glb"
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

Build the project:
```bash
npm run build
npm run start
```

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Best Practices, SEO)
- **Core Web Vitals**: Optimized for all metrics
- **Bundle Size**: Tree-shaken and optimized
- **Images**: Next.js Image optimization
- **3D Performance**: Adaptive DPR and effect management

## 🎨 Customization

### Colors

Update the brand colors in `tailwind.config.ts`:

```typescript
brand: {
  500: '#your-color',
  // ... other shades
}
```

### Animations

Modify animation timings in `src/app/globals.css`:

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
```

### 3D Scenes

Customize Three.js scenes in `src/components/canvas/`:

```typescript
<Scene
  camera={{ fov: 60, position: [0, 0, 8] }}
  effects={{ bloom: true, depthOfField: true }}
>
  {/* Your 3D content */}
</Scene>
```

## 🔧 Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format with Prettier

# SEO
npm run sitemap      # Generate sitemap
```

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: Tailwind's responsive utilities
- **Touch Friendly**: Optimized touch interactions
- **Performance**: Adaptive 3D rendering for mobile

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels
- **Focus Management**: Visible focus indicators
- **Reduced Motion**: Respects user preferences
- **Color Contrast**: WCAG compliant

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Chrome Mobile
- **Fallbacks**: Graceful degradation for older browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Three.js](https://threejs.org/) - 3D graphics library
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - UI component library

## 📞 Support

If you have any questions or need help:

- Create an issue on GitHub
- Check the documentation
- Review the code examples

---

**Built with ❤️ using modern web technologies**
