# 🏋️ APEX Gym - 3D Landing Page

## 🎯 Project Overview

A high-performance, immersive 3D landing page for a modern gym, built with Nuxt 3, Vue 3, Three.js (via TresJS), and GSAP. This project combines cutting-edge web technologies to deliver a dynamic, engaging user experience that reflects the energy and power of a premium fitness brand.

---

## 🎨 Concept & Visual Direction

### Theme
- **Fitness, Power, Energy, Modern**
- Raw strength meets digital innovation
- Cyberpunk-inspired aesthetics with athletic energy

### Color Palette
```css
Primary:    #00d9ff (Electric Cyan)
Secondary:  #ff6b35 (Neon Orange)
Dark:       #0a0a0a (Deep Black)
Charcoal:   #1a1a1a (Dark Gray)
Silver:     #c0c0c0 (Metallic)
```

### Typography
- **Headings:** Bebas Neue (bold, impactful, sports-inspired)
- **Body:** Montserrat (clean, modern, highly readable)

### Mood
Bold, immersive, motivational—designed to inspire action and convey strength through motion and visual depth.

---

## 📐 Page Structure

```
┌─────────────────────────────────────┐
│         NAVIGATION                   │  ← Sticky nav with glassmorphism
├─────────────────────────────────────┤
│         HERO (3D)                    │  ← Three.js scene with floating objects
│  - Animated gym equipment            │
│  - Particle effects                  │
│  - Dynamic lighting                  │
├─────────────────────────────────────┤
│         ABOUT                        │  ← Scroll-triggered animations
│  - Parallax images                   │
│  - Counter animations                │
├─────────────────────────────────────┤
│         SERVICES                     │  ← 3D hover effects on cards
│  - Interactive pricing cards         │
│  - Mouse-tracking parallax           │
├─────────────────────────────────────┤
│         TRAINERS                     │  ← Animated profile cards
│  - Staggered entrance                │
│  - 3D tilt on hover                  │
├─────────────────────────────────────┤
│         CTA (3D Background)          │  ← Animated geometric shapes
│  - Floating rings                    │
│  - Glow effects                      │
├─────────────────────────────────────┤
│         FOOTER                       │  ← Parallax stars background
│  - Newsletter signup                 │
│  - Social links                      │
└─────────────────────────────────────┘
```

---

## 🛠️ Technical Stack

### Core Technologies
- **Nuxt 3** (v4.1.3) - SSR & SSG framework
- **Vue 3** (v3.5.22) - Composition API
- **Three.js** (v0.180.0) - 3D rendering
- **TresJS** (v5.1.0) - Vue bindings for Three.js
- **GSAP** (v3.13.0) - Professional animation library
- **TailwindCSS** (v6.14.0) - Utility-first styling

### Build Tools
- **Vite** - Fast HMR and optimized builds
- **TypeScript** - Type safety

---

## 📂 Project Structure

```
gym/
├── assets/
│   └── css/
│       └── main.css              # Global styles, custom properties
├── components/
│   ├── Navigation.vue            # Sticky navigation with mobile menu
│   └── sections/
│       ├── Hero3D.vue            # Three.js hero with floating objects
│       ├── AboutSection.vue      # Scroll animations + counters
│       ├── ServicesSection.vue   # 3D card hover effects
│       ├── TrainersSection.vue   # Animated trainer cards
│       ├── CTASection.vue        # 3D background with rings
│       └── FooterSection.vue     # Parallax footer
├── composables/
│   ├── useAnimations.ts          # GSAP animation utilities
│   └── usePerformance.ts         # Performance optimization helpers
├── pages/
│   └── index.vue                 # Main landing page
├── public/                       # Static assets (images, 3D models)
├── app.vue                       # Root component
├── nuxt.config.ts                # Nuxt configuration
├── tailwind.config.js            # Tailwind configuration
└── package.json                  # Dependencies
```

---

## 🎬 Animation Details

### GSAP Animations

#### 1. **Hero Entrance** ([app.vue](app.vue))
```typescript
timeline
  .from('.hero-title', { y: 120, opacity: 0, duration: 1.2 })
  .from('.hero-subtitle', { y: 60, opacity: 0, duration: 1 }, '-=0.6')
  .from('.hero-cta', { scale: 0.8, opacity: 0, ease: 'back.out' }, '-=0.4')
```

#### 2. **ScrollTrigger Sections**
- **Trigger point:** `start: 'top 70%'`
- **Effects:** Fade in, slide up, scale
- **Stagger:** 0.1-0.2s between elements

#### 3. **3D Tilt on Cards**
- Mouse position tracked
- `rotateX` and `rotateY` based on cursor
- `transformPerspective: 1000px`

### Three.js 3D Elements

#### Hero Scene
- **Dumbbell:** Rotating metallic cylinder
- **Kettlebell:** Floating sphere with physics-like motion
- **Torus:** Animated ring with emissive glow
- **Particles:** 1000 points forming energy field
- **Lighting:** Spot lights with primary/secondary colors

#### Animation Loop
```typescript
// Continuous rotation + floating
dumbbell.rotation.x += 0.005
dumbbell.position.y = 1 + Math.sin(Date.now() * 0.001) * 0.3
```

---

## ⚡ Performance Optimizations

### 1. **Code Splitting**
```typescript
// Dynamic imports for heavy components
const Hero3D = defineAsyncComponent(() => import('~/components/sections/Hero3D.vue'))
```

### 2. **Device Detection**
```typescript
const { getPerformanceTier, isMobile } = usePerformance()
const settings = getAnimationSettings()

// Adjust particle count, shadow quality based on device
if (settings.enable3D === false) {
  // Fallback to 2D gradients
}
```

### 3. **WebGL Optimizations**
- **Pixel ratio:** Capped at 2 for high-DPI displays
- **Shadow maps:** Disabled on mobile
- **Geometry reuse:** Single geometry for multiple meshes
- **LOD (Level of Detail):** Simplify models at distance

### 4. **GSAP Performance**
- `will-change: transform` on animated elements
- GPU acceleration with `translateZ(0)`
- Kill ScrollTrigger instances on unmount

### 5. **Image Optimization**
- Lazy loading with Intersection Observer
- WebP format with fallbacks
- Responsive images with `srcset`

### 6. **Animation Performance**
- Reduced motion support: `prefers-reduced-motion`
- Throttled scroll handlers
- `requestAnimationFrame` for smooth 60fps

---

## 📱 Responsive Design

### Breakpoints (Tailwind)
```css
sm:  640px   /* Mobile landscape */
md:  768px   /* Tablets */
lg:  1024px  /* Desktops */
xl:  1280px  /* Large desktops */
```

### Mobile Optimizations
- Hamburger menu for navigation
- Simplified 3D scenes (fewer particles)
- Touch-optimized interactions
- Reduced animation complexity

### Grid Layouts
- Services: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Trainers: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

---

## 🎨 Design Best Practices

### 1. **Visual Hierarchy**
- Large, bold headings (7xl-9xl) for impact
- Gradient text on key phrases
- Consistent spacing (Tailwind gap utilities)

### 2. **Micro-interactions**
- Hover states on all buttons
- Glow effects on CTAs
- Scale transforms (1.05x) for emphasis
- Smooth color transitions (300ms)

### 3. **Accessibility**
- Semantic HTML (`<nav>`, `<section>`, `<footer>`)
- Keyboard navigation support
- Focus states on interactive elements
- Respect `prefers-reduced-motion`

### 4. **Loading States**
- Skeleton screens for content
- Smooth fade-ins for images
- Progressive enhancement

---

## 🚀 Getting Started

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
```
http://localhost:3000
```

### Environment Variables
Create `.env` file:
```env
# API endpoints (if needed)
NUXT_PUBLIC_API_URL=https://api.apexgym.com

# Analytics (optional)
NUXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 🎯 Key Features

### ✅ Implemented
- [x] 3D hero with Three.js
- [x] Smooth scroll animations (GSAP)
- [x] Interactive service cards with 3D tilt
- [x] Animated trainer profiles
- [x] CTA section with 3D background
- [x] Responsive navigation
- [x] Performance optimization utilities
- [x] Mobile-responsive design
- [x] Accessibility features

### 🚧 Future Enhancements
- [ ] Add real gym images (replace placeholders)
- [ ] Integrate CMS for content management
- [ ] Add booking system for trainers
- [ ] Implement user authentication
- [ ] Add blog section
- [ ] Integrate payment gateway
- [ ] Add class schedule calendar
- [ ] Implement live chat support
- [ ] Add member testimonials video carousel

---

## 🧩 Component API

### Hero3D.vue
```typescript
// No props - fully self-contained
// Emits: none
// Composables: useAnimations()
```

### ServicesSection.vue
```typescript
// Props: none
// Data: services[] array
// Features: 3D card tilt, mouse tracking
```

### TrainersSection.vue
```typescript
// Props: none
// Data: trainers[] array with certifications
// Features: Staggered animations, parallax
```

---

## 🎨 Customization Guide

### Colors
Edit [tailwind.config.js](tailwind.config.js):
```javascript
colors: {
  primary: '#00d9ff',    // Change to your brand color
  secondary: '#ff6b35',  // Change to your accent color
}
```

### Fonts
Update [nuxt.config.ts](nuxt.config.ts):
```typescript
link: [
  { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Your+Font' }
]
```

### 3D Models
1. Export models as `.glb` or `.gltf`
2. Place in `/public/models/`
3. Use DRACO compression for smaller file sizes
4. Import in component:
```vue
<TresMesh>
  <TresGLTFModel :src="'/models/dumbbell.glb'" />
</TresMesh>
```

---

## 📊 Performance Metrics

### Target Metrics
- **First Contentful Paint (FCP):** < 1.5s
- **Largest Contentful Paint (LCP):** < 2.5s
- **Time to Interactive (TTI):** < 3.5s
- **Cumulative Layout Shift (CLS):** < 0.1
- **Frame Rate:** 60fps (on high-end devices)

### Optimization Checklist
- [x] Image compression (WebP)
- [x] Code splitting
- [x] Tree shaking
- [x] Minification
- [x] Lazy loading
- [x] CDN for fonts
- [x] GPU acceleration
- [x] Debounced scroll handlers

---

## 🐛 Troubleshooting

### Issue: Three.js not rendering
**Solution:** Ensure WebGL is supported. Check browser console for errors.

### Issue: Animations jank on scroll
**Solution:** Reduce particle count or disable 3D on lower-end devices using `usePerformance()`.

### Issue: Build errors with TresJS
**Solution:** Make sure all Three.js components are wrapped in `<ClientOnly>`.

### Issue: GSAP ScrollTrigger not working
**Solution:** Initialize GSAP in `onMounted()` and kill triggers in `onUnmounted()`.

---

## 📖 Resources

### Documentation
- [Nuxt 3 Docs](https://nuxt.com/docs)
- [TresJS Docs](https://tresjs.org/)
- [GSAP Docs](https://greensock.com/docs/)
- [Three.js Docs](https://threejs.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### Inspiration
- [Awwwards](https://www.awwwards.com/) - Web design inspiration
- [Dribbble](https://dribbble.com/) - UI/UX inspiration
- [Three.js Examples](https://threejs.org/examples/) - 3D inspiration

---

## 📄 License

This project is built as a demonstration of modern web technologies for educational purposes.

---

## 👨‍💻 Development Notes

### Animation Timing
- **Entrance animations:** 1-1.5s duration
- **Hover effects:** 300ms transitions
- **Scroll reveals:** 0.8-1.2s with stagger

### Z-Index Hierarchy
```
Navigation:  z-50
Hero 3D:     z-10
Content:     z-0
Background:  z-[-1]
```

### Performance Testing
```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun

# Bundle analyzer
npx nuxt analyze
```

---

**Built with ❤️ and 🔥 by your senior front-end developer**
