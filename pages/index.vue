<template>
  <div class="landing-page">
    <!-- Navigation -->
    <Navigation />

    <!-- Hero Section with Background Image -->
    <section class="hero-section relative flex h-screen w-full items-center justify-center overflow-hidden bg-dark">
      <!-- Background Image -->
      <div class="absolute inset-0">
        <img
          src="/images/hero/hero.jpg"
          alt="Premium gym facility"
          class="h-full w-full object-cover"
          loading="eager"
        />
        <!-- Dark Overlay for text readability -->
        <div class="absolute inset-0 bg-gradient-to-br from-dark/80 via-dark/60 to-dark/80"></div>
        <!-- Radial Glow Effect -->
        <div class="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent"></div>
      </div>

      <!-- Content -->
      <div class="relative z-10 px-4 text-center">
        <h1 class="hero-title heading-font text-7xl font-bold leading-none text-white md:text-9xl">
          <span class="gradient-text">UNLEASH</span><br />
          YOUR POWER
        </h1>

        <p class="hero-subtitle mt-6 text-lg font-light text-gray-300 md:text-2xl">
          Transform Your Body. Elevate Your Mind. Dominate Your Goals.
        </p>

        <div class="hero-cta mt-12 flex justify-center gap-6">
          <button class="group relative overflow-hidden rounded-full bg-primary px-10 py-4 font-bold text-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,217,255,0.6)]">
            <span class="relative z-10">JOIN NOW</span>
            <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
          </button>
          <button class="rounded-full border-2 border-primary px-10 py-4 font-bold text-primary transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-dark hover:shadow-[0_0_40px_rgba(0,217,255,0.4)]">
            FREE TRIAL
          </button>
        </div>

        <!-- Stats -->
        <div class="hero-stats mt-20 grid grid-cols-3 gap-8 border-t border-gray-800 pt-8">
          <div>
            <div class="heading-font text-5xl font-bold text-primary">500+</div>
            <div class="mt-2 text-sm uppercase tracking-wider text-gray-400">Members</div>
          </div>
          <div>
            <div class="heading-font text-5xl font-bold text-primary">15+</div>
            <div class="mt-2 text-sm uppercase tracking-wider text-gray-400">Trainers</div>
          </div>
          <div>
            <div class="heading-font text-5xl font-bold text-primary">24/7</div>
            <div class="mt-2 text-sm uppercase tracking-wider text-gray-400">Access</div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 animate-bounce">
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs uppercase tracking-widest text-gray-500">Scroll</span>
          <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <AboutSection />

    <!-- Services Section -->
    <ServicesSection />

    <!-- Trainers Section -->
    <TrainersSection />

    <!-- CTA Section (No 3D for now) -->
    <section class="cta-section bg-dark py-32">
      <div class="section-container text-center">
        <h2 class="heading-font text-6xl font-bold text-white md:text-8xl">
          START YOUR
          <span class="gradient-text block">TRANSFORMATION</span>
          TODAY
        </h2>
        <div class="mt-12">
          <button class="rounded-full bg-primary px-12 py-5 text-lg font-bold text-dark transition hover:scale-105">
            CLAIM FREE MONTH
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import AboutSection from '~/components/sections/AboutSection.vue'
import ServicesSection from '~/components/sections/ServicesSection.vue'
import TrainersSection from '~/components/sections/TrainersSection.vue'
import FooterSection from '~/components/sections/FooterSection.vue'
import Navigation from '~/components/Navigation.vue'

useHead({
  title: 'APEX Gym - Unleash Your Power',
  meta: [
    {
      name: 'description',
      content: 'Transform your body and mind at APEX Gym.',
    },
  ],
})

onMounted(() => {
  if (!import.meta.client) return

  // Hero entrance animations
  const tl = gsap.timeline({ delay: 0.3 })

  tl.from('.hero-title', {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: 'power4.out',
  })
    .from('.hero-subtitle', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .from('.hero-cta button', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: 'back.out(1.7)',
    }, '-=0.3')
    .from('.hero-stats > div', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
    }, '-=0.2')
})
</script>

<style scoped>
.landing-page {
  position: relative;
  overflow-x: hidden;
}

/* Hero section radial glow effect */
.hero-section::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 800px;
  height: 800px;
  background: radial-gradient(circle, rgba(0, 217, 255, 0.15) 0%, transparent 70%);
  pointer-events: none;
  z-index: 1;
}
</style>
