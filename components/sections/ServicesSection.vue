<template>
  <section class="services-section relative bg-dark py-32">
    <div class="section-container">
      <!-- Section Header -->
      <div class="mb-20 text-center">
        <span class="mb-4 inline-block rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-secondary">
          Our Programs
        </span>
        <h2 class="heading-font section-title text-5xl font-bold md:text-7xl">
          ELEVATE YOUR
          <span class="gradient-text block">TRAINING</span>
        </h2>
        <p class="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          Customized programs designed to match your goals and fitness level
        </p>
      </div>

      <!-- Services Grid -->
      <div class="services-grid grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="service-card group relative overflow-hidden rounded-2xl bg-charcoal p-8 transition-all duration-500 hover:-translate-y-2"
          :class="`service-${index}`"
        >
          <!-- Gradient Overlay -->
          <div class="absolute inset-0 bg-gradient-to-br from-primary/0 to-secondary/0 opacity-0 transition-opacity duration-500 group-hover:from-primary/10 group-hover:to-secondary/10 group-hover:opacity-100"></div>

          <!-- Icon -->
          <div class="relative z-10 mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]">
            <svg class="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="service.icon" />
            </svg>
          </div>

          <!-- Content -->
          <div class="relative z-10">
            <h3 class="heading-font mb-3 text-2xl font-bold text-white">{{ service.title }}</h3>
            <p class="mb-6 text-gray-400">{{ service.description }}</p>

            <!-- Features -->
            <ul class="mb-8 space-y-2">
              <li v-for="feature in service.features" :key="feature" class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                {{ feature }}
              </li>
            </ul>

            <!-- Price -->
            <div class="mb-6 flex items-baseline gap-2">
              <span class="heading-font text-4xl font-bold text-white">{{ service.price }}</span>
              <span class="text-gray-500">/month</span>
            </div>

            <!-- CTA Button -->
            <button class="w-full rounded-xl bg-primary/10 py-3 font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-dark hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]">
              Choose Plan
            </button>
          </div>

          <!-- 3D Hover Effect Layer -->
          <div class="hover-layer absolute inset-0 pointer-events-none">
            <div class="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style="background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0, 217, 255, 0.1) 0%, transparent 50%)"></div>
          </div>

          <!-- Border Glow -->
          <div class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style="box-shadow: inset 0 0 20px rgba(0, 217, 255, 0.2)"></div>
        </div>
      </div>

      <!-- Additional Info -->
      <div class="cta-banner mt-20 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 p-12 text-center">
        <h3 class="heading-font text-4xl font-bold text-white md:text-5xl">
          Not Sure Which Plan Is Right?
        </h3>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          Book a free consultation with our fitness experts to find the perfect program for your goals
        </p>
        <button class="mt-8 rounded-full bg-white px-10 py-4 font-bold text-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
          BOOK FREE CONSULTATION
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const services = [
  {
    title: 'Strength Training',
    description: 'Build muscle and increase power with expert-guided resistance training',
    icon: 'M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4',
    features: [
      'Personalized workout plans',
      'Progressive overload tracking',
      'Form correction & technique',
      'Nutrition guidance included',
    ],
    price: '$79',
  },
  {
    title: 'HIIT & Conditioning',
    description: 'High-intensity interval training for maximum fat burn and endurance',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    features: [
      'Small group classes (max 12)',
      'Heart rate zone training',
      'Metabolic conditioning',
      'Recovery protocols',
    ],
    price: '$99',
  },
  {
    title: 'Athletic Performance',
    description: 'Sport-specific training for competitive athletes and enthusiasts',
    icon: 'M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9',
    features: [
      'Speed & agility drills',
      'Explosive power training',
      'Sport-specific movements',
      'Injury prevention focus',
    ],
    price: '$129',
  }
]

onMounted(() => {
  if (!import.meta.client) return

  gsap.registerPlugin(ScrollTrigger)

  // Animate section title
  gsap.from('.section-title', {
    scrollTrigger: {
      trigger: '.section-title',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })

  // Stagger cards animation
  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 70%',
    },
    y: 80,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  })

  // 3D tilt effect on mouse move
  const cards = document.querySelectorAll('.service-card')
  cards.forEach((card) => {
    const htmlCard = card as HTMLElement
    const hoverLayer = card.querySelector('.hover-layer') as HTMLElement

    htmlCard.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = htmlCard.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = ((y - centerY) / centerY) * 10
      const rotateY = ((x - centerX) / centerX) * 10

      gsap.to(htmlCard, {
        rotationX: -rotateX,
        rotationY: rotateY,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1000,
      })

      // Update hover layer gradient position
      if (hoverLayer) {
        const xPercent = (x / rect.width) * 100
        const yPercent = (y / rect.height) * 100
        hoverLayer.style.setProperty('--mouse-x', `${xPercent}%`)
        hoverLayer.style.setProperty('--mouse-y', `${yPercent}%`)
      }
    })

    htmlCard.addEventListener('mouseleave', () => {
      gsap.to(htmlCard, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: 'power2.out',
      })
    })
  })

  // Animate CTA banner
  gsap.from('.cta-banner', {
    scrollTrigger: {
      trigger: '.cta-banner',
      start: 'top 80%',
    },
    scale: 0.95,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })
})
</script>

<style scoped>
.service-card {
  transform-style: preserve-3d;
}
</style>
