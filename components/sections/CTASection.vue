<template>
  <section class="cta-section relative overflow-hidden bg-dark py-32">
    <!-- Animated 3D Background -->
    <div class="absolute inset-0 z-0">
      <ClientOnly>
        <TresCanvas v-bind="gl">
          <TresPerspectiveCamera :position="[0, 0, 5]" />
          <TresAmbientLight :intensity="0.5" />

          <!-- Animated Rings -->
          <TresMesh
            v-for="(ring, i) in rings"
            :key="i"
            ref="ringRefs"
            :position="ring.position"
            :rotation="ring.rotation"
          >
            <TresTorusGeometry :args="[ring.radius, 0.05, 16, 100]" />
            <TresMeshStandardMaterial
              :color="ring.color"
              :emissive="ring.color"
              :emissiveIntensity="0.5"
              :transparent="true"
              :opacity="0.3"
            />
          </TresMesh>
        </TresCanvas>
      </ClientOnly>
    </div>

    <!-- Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark"></div>

    <!-- Content -->
    <div class="section-container relative z-10">
      <div class="cta-content mx-auto max-w-4xl text-center">
        <!-- Badge -->
        <div class="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/5 px-6 py-3 backdrop-blur-sm">
          <span class="relative flex h-3 w-3">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span class="relative inline-flex h-3 w-3 rounded-full bg-primary"></span>
          </span>
          <span class="text-sm font-semibold uppercase tracking-wider text-primary">Limited Spots Available</span>
        </div>

        <!-- Main Heading -->
        <h2 class="heading-font cta-title mb-6 text-6xl font-bold leading-tight md:text-8xl">
          START YOUR
          <span class="gradient-text block">TRANSFORMATION</span>
          TODAY
        </h2>

        <p class="cta-subtitle mx-auto mb-12 max-w-2xl text-xl text-gray-300">
          Join 500+ members who have already transformed their lives.
          Get your <strong class="text-primary">first month FREE</strong> when you sign up today.
        </p>

        <!-- CTA Buttons -->
        <div class="cta-buttons flex flex-wrap justify-center gap-6">
          <button class="group relative overflow-hidden rounded-full bg-primary px-12 py-5 text-lg font-bold text-dark shadow-[0_0_40px_rgba(0,217,255,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(0,217,255,0.6)]">
            <span class="relative z-10 flex items-center gap-3">
              CLAIM FREE MONTH
              <svg class="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <!-- Shine effect -->
            <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
          </button>

          <button class="rounded-full border-2 border-white/20 bg-white/5 px-12 py-5 text-lg font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/10">
            SCHEDULE TOUR
          </button>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators mt-16 grid gap-8 border-t border-gray-800 pt-12 md:grid-cols-3">
          <div class="indicator-item">
            <div class="mb-3 flex justify-center">
              <svg class="h-8 w-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <div class="heading-font text-3xl font-bold text-white">4.9/5</div>
            <div class="mt-2 text-sm text-gray-400">Average Rating</div>
          </div>

          <div class="indicator-item">
            <div class="mb-3 flex justify-center">
              <svg class="h-8 w-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div class="heading-font text-3xl font-bold text-white">Certified</div>
            <div class="mt-2 text-sm text-gray-400">Premium Facility</div>
          </div>

          <div class="indicator-item">
            <div class="mb-3 flex justify-center">
              <svg class="h-8 w-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div class="heading-font text-3xl font-bold text-white">24/7</div>
            <div class="mt-2 text-sm text-gray-400">Access Anytime</div>
          </div>
        </div>

        <!-- Money Back Guarantee -->
        <div class="guarantee mt-12 inline-flex items-center gap-4 rounded-2xl border border-primary/20 bg-primary/5 px-8 py-4 backdrop-blur-sm">
          <svg class="h-10 w-10 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
          </svg>
          <div class="text-left">
            <div class="font-bold text-white">30-Day Money Back Guarantee</div>
            <div class="text-sm text-gray-400">Not satisfied? Get a full refund, no questions asked.</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ringRefs = ref([])

const gl = {
  clearColor: 'transparent',
  alpha: true,
  antialias: true,
}

const rings = [
  { position: [0, 0, 0], rotation: [0, 0, 0], radius: 2, color: 0x00d9ff },
  { position: [0, 0, -1], rotation: [Math.PI / 2, 0, 0], radius: 2.5, color: 0xff6b35 },
  { position: [0, 0, 1], rotation: [0, Math.PI / 2, 0], radius: 3, color: 0x00d9ff },
]

let animationFrame: number

onMounted(() => {
  if (!import.meta.client) return

  gsap.registerPlugin(ScrollTrigger)

  // Entrance animations
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 60%',
    },
  })

  tl.from('.cta-title', {
    y: 80,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })
    .from('.cta-subtitle', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .from('.cta-buttons button', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: 'back.out(1.7)',
    }, '-=0.3')
    .from('.indicator-item', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
    }, '-=0.2')

  // Animate 3D rings
  const animate = () => {
    ringRefs.value.forEach((ring, i) => {
      if (ring) {
        ring.rotation.x += 0.003 * (i + 1)
        ring.rotation.y += 0.002 * (i + 1)
        ring.rotation.z += 0.001 * (i + 1)
      }
    })
    animationFrame = requestAnimationFrame(animate)
  }

  animate()
})

onUnmounted(() => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
})
</script>

<style scoped>
.gradient-text {
  animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0%, 100% {
    filter: hue-rotate(0deg);
  }
  50% {
    filter: hue-rotate(10deg);
  }
}
</style>
