<template>
  <section class="trainers-section relative overflow-hidden bg-charcoal py-32">
    <!-- Animated Background -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 40px 40px;"></div>
    </div>

    <div class="section-container relative z-10">
      <!-- Section Header -->
      <div class="mb-20 text-center">
        <span class="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Meet Your Team
        </span>
        <h2 class="heading-font section-title text-5xl font-bold md:text-7xl">
          ELITE
          <span class="gradient-text block">TRAINERS</span>
        </h2>
        <p class="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          World-class certified professionals dedicated to your transformation
        </p>
      </div>

      <!-- Trainers Grid -->
      <div class="trainers-grid grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(trainer, index) in trainers"
          :key="trainer.name"
          class="trainer-card group relative overflow-hidden rounded-2xl bg-dark"
          :style="{ '--index': index }"
        >
          <!-- Image Container -->
          <div class="image-wrapper relative aspect-[3/4] overflow-hidden">
            <!-- Placeholder gradient -->
            <div class="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>

            <!-- Image overlay (would be replaced with actual image) -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-center">
                <div class="heading-font text-6xl font-bold opacity-20">{{ trainer.name.split(' ')[0][0] }}</div>
              </div>
            </div>

            <!-- Hover Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90"></div>

            <!-- Social Links (appear on hover) -->
            <div class="absolute right-4 top-4 flex translate-x-12 flex-col gap-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
              <a
                v-for="social in trainer.socials"
                :key="social.platform"
                :href="social.url"
                class="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm transition-all duration-300 hover:bg-primary hover:scale-110"
              >
                <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path v-if="social.platform === 'instagram'" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  <path v-else-if="social.platform === 'twitter'" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Content -->
          <div class="content-wrapper p-6">
            <h3 class="heading-font mb-1 text-2xl font-bold text-white">{{ trainer.name }}</h3>
            <p class="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">{{ trainer.specialty }}</p>
            <p class="mb-4 text-sm leading-relaxed text-gray-400">{{ trainer.bio }}</p>

            <!-- Stats -->
            <div class="mb-4 grid grid-cols-2 gap-4 border-t border-gray-800 pt-4">
              <div>
                <div class="heading-font text-2xl font-bold text-primary">{{ trainer.experience }}+</div>
                <div class="text-xs text-gray-500">Years Exp.</div>
              </div>
              <div>
                <div class="heading-font text-2xl font-bold text-primary">{{ trainer.clients }}+</div>
                <div class="text-xs text-gray-500">Clients</div>
              </div>
            </div>

            <!-- Certifications -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="cert in trainer.certifications"
                :key="cert"
                class="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {{ cert }}
              </span>
            </div>

            <!-- Book Button -->
            <button class="mt-6 w-full rounded-xl bg-primary/10 py-3 font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-dark hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]">
              Book Session
            </button>
          </div>

          <!-- Animated Border -->
          <div class="animated-border absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style="background: linear-gradient(45deg, transparent 30%, rgba(0, 217, 255, 0.3), transparent 70%); background-size: 200% 200%; animation: borderGlow 3s linear infinite;"></div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="mt-20 text-center">
        <button class="inline-flex items-center gap-3 rounded-full border-2 border-primary px-10 py-4 font-bold text-primary transition-all duration-300 hover:bg-primary hover:text-dark hover:shadow-[0_0_40px_rgba(0,217,255,0.5)]">
          <span>VIEW ALL TRAINERS</span>
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const trainers = [
  {
    name: 'Marcus Stone',
    specialty: 'Strength & Conditioning',
    bio: 'Former Olympic powerlifter specializing in building raw strength and explosive power.',
    experience: 12,
    clients: 500,
    certifications: ['CSCS', 'USAW', 'NASM-PES'],
    socials: [
      { platform: 'instagram', url: '#' },
      { platform: 'twitter', url: '#' },
    ],
  },
  {
    name: 'Sarah Chen',
    specialty: 'HIIT & Functional',
    bio: 'CrossFit Games athlete bringing elite conditioning and metabolic training expertise.',
    experience: 8,
    clients: 350,
    certifications: ['CF-L3', 'NASM-CPT'],
    socials: [
      { platform: 'instagram', url: '#' },
      { platform: 'twitter', url: '#' },
    ],
  },
  {
    name: 'Devon Wright',
    specialty: 'Athletic Performance',
    bio: 'Ex-NFL strength coach focused on speed, agility, and sport-specific training.',
    experience: 15,
    clients: 600,
    certifications: ['CSCS', 'SCCC', 'USATF'],
    socials: [
      { platform: 'instagram', url: '#' },
      { platform: 'twitter', url: '#' },
    ],
  },
  {
    name: 'Ava Martinez',
    specialty: 'Yoga & Mobility',
    bio: 'Certified yoga instructor combining mindfulness with functional movement patterns.',
    experience: 10,
    clients: 400,
    certifications: ['RYT-500', 'FRC'],
    socials: [
      { platform: 'instagram', url: '#' },
      { platform: 'twitter', url: '#' },
    ],
  },
]

onMounted(() => {
  if (!import.meta.client) return

  gsap.registerPlugin(ScrollTrigger)

  // Animate section title
  gsap.from('.section-title', {
    scrollTrigger: {
      trigger: '.trainers-section',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })

  // Stagger trainer cards with 3D entrance
  gsap.from('.trainer-card', {
    scrollTrigger: {
      trigger: '.trainers-grid',
      start: 'top 70%',
    },
    y: 100,
    opacity: 0,
    rotationX: -30,
    transformPerspective: 1000,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
  })

  // Parallax effect on cards
  const cards = document.querySelectorAll('.trainer-card')
  cards.forEach((card) => {
    const htmlCard = card as HTMLElement

    gsap.to(htmlCard, {
      scrollTrigger: {
        trigger: htmlCard,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: -30,
      ease: 'none',
    })
  })
})
</script>

<style scoped>
@keyframes borderGlow {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.trainer-card {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.trainer-card:hover {
  z-index: 10;
}
</style>
