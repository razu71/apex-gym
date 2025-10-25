# 🏋️ APEX Gym - Immersive 3D Landing Page

![Nuxt 3](https://img.shields.io/badge/Nuxt-3.x-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white)
![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.180-000000?style=for-the-badge&logo=three.js&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.13-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A cutting-edge, high-performance 3D landing page for a modern gym. Features immersive WebGL graphics, smooth scroll animations, and dynamic interactions that showcase the brand's energy and power.

---

## ✨ Features

- 🎨 **Immersive 3D Graphics** - WebGL-powered hero section with floating gym equipment
- 🎬 **Smooth Animations** - GSAP-powered transitions and ScrollTrigger effects
- 📱 **Fully Responsive** - Optimized for all devices (desktop, tablet, mobile)
- ⚡ **High Performance** - Smart device detection and progressive enhancement
- ♿ **Accessible** - Respects `prefers-reduced-motion` and keyboard navigation
- 🎯 **Modern Stack** - Nuxt 3, Vue 3 Composition API, TypeScript
- 🎨 **Beautiful UI** - Cyberpunk-inspired design with bold typography
- 🔧 **Developer-Friendly** - Clean code structure, TypeScript, composables

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository (or use this project)
cd gym

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see your gym landing page in action! 🎉

### Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

---

## 📂 Project Structure

```
gym/
├── assets/css/           # Global styles and Tailwind config
├── components/
│   ├── Navigation.vue    # Sticky navigation bar
│   └── sections/         # Page sections
│       ├── Hero3D.vue            # 3D hero with Three.js
│       ├── AboutSection.vue      # About with animations
│       ├── ServicesSection.vue   # Pricing cards with 3D tilt
│       ├── TrainersSection.vue   # Team profiles
│       ├── CTASection.vue        # Call-to-action with 3D bg
│       └── FooterSection.vue     # Footer with parallax
├── composables/
│   ├── useAnimations.ts      # GSAP animation utilities
│   └── usePerformance.ts     # Performance optimization
├── pages/
│   └── index.vue             # Main landing page
├── public/                   # Static assets
├── app.vue                   # Root component
├── nuxt.config.ts            # Nuxt configuration
├── tailwind.config.js        # Tailwind configuration
└── package.json
```

---

## 🎨 Design System

### Colors
| Color      | Hex       | Usage                |
|------------|-----------|----------------------|
| Primary    | `#00d9ff` | CTAs, links, accents |
| Secondary  | `#ff6b35` | Highlights, gradients|
| Dark       | `#0a0a0a` | Backgrounds          |
| Charcoal   | `#1a1a1a` | Cards, sections      |

### Typography
- **Headings:** Bebas Neue (bold, impactful)
- **Body:** Montserrat (clean, readable)

---

## 🎬 Key Animations

### Hero Entrance
Timeline animation with staggered reveals for title, subtitle, and CTA buttons.

### Scroll Triggers
All sections animate into view as you scroll, with:
- Fade in + slide up
- Staggered card reveals
- Counter animations
- Parallax effects

### 3D Interactions
- **Service Cards:** 3D tilt on mouse move
- **Trainers:** Hover effects with border glow
- **Hero Scene:** Continuous rotation of 3D objects

---

## ⚡ Performance

### Optimization Techniques
✅ Code splitting & lazy loading
✅ Device-tier detection (high/medium/low)
✅ Reduced particle counts on mobile
✅ GPU-accelerated animations
✅ WebP images with fallbacks
✅ Debounced scroll handlers
✅ SSR with Nuxt 3

### Target Metrics
- **FCP:** < 1.5s
- **LCP:** < 2.5s
- **FPS:** 60fps on high-end devices

---

## 🛠️ Customization

### Change Brand Colors
Edit [`tailwind.config.js`](tailwind.config.js):
```javascript
colors: {
  primary: '#YOUR_COLOR',
  secondary: '#YOUR_COLOR',
}
```

### Replace Placeholder Content
1. **Images:** Add to `/public/images/`
2. **3D Models:** Add `.glb` files to `/public/models/`
3. **Content:** Update section components in `/components/sections/`

### Add New Sections
```bash
# Create new section component
touch components/sections/NewSection.vue

# Import in pages/index.vue
import NewSection from '~/components/sections/NewSection.vue'
```

---

## 📖 Documentation

For detailed technical documentation, see [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md).

Topics covered:
- Complete architecture overview
- Animation implementation details
- Performance optimization strategies
- Component API reference
- Troubleshooting guide

---

## 🧪 Testing

```bash
# Run type checking
npm run typecheck

# Analyze bundle size
npx nuxt analyze
```

---

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note:** 3D features require WebGL 2.0 support. Graceful fallbacks are provided for older browsers.

---

## 📝 Tech Stack Details

| Technology | Version | Purpose |
|------------|---------|---------|
| Nuxt       | 4.1.3   | SSR Framework |
| Vue        | 3.5.22  | UI Framework |
| Three.js   | 0.180.0 | 3D Graphics |
| TresJS     | 5.1.0   | Vue Three.js bindings |
| GSAP       | 3.13.0  | Animations |
| Tailwind   | 6.14.0  | Styling |
| TypeScript | Latest  | Type Safety |

---

## 🎯 Use Cases

Perfect for:
- 🏋️ Gym & Fitness Centers
- 💪 Personal Trainer Portfolios
- 🥊 Martial Arts Studios
- 🧘 Yoga & Wellness Centers
- 🏃 Athletic Training Facilities
- 🎾 Sports Clubs

---

## 🤝 Contributing

This is a demonstration project showcasing modern web development techniques. Feel free to:
- Fork and customize for your own projects
- Report issues or suggest improvements
- Use as a learning resource

---

## 📜 License

This project is built for educational and demonstration purposes.

---

## 🙏 Acknowledgments

- **Three.js** - Amazing 3D library
- **GSAP** - Professional animation tools
- **Nuxt Team** - Excellent framework
- **TresJS** - Vue Three.js integration

---

## 📞 Support

Need help customizing this for your gym?

- 📧 Email: info@apexgym.com
- 🐦 Twitter: [@apexgym](https://twitter.com/apexgym)
- 💬 Discord: [Join our community](#)

---

**Built with ❤️ and 💪 using modern web technologies**

[View Live Demo](#) | [Read Full Docs](PROJECT_DOCUMENTATION.md) | [Report Issue](#)
