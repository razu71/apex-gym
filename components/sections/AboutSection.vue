<template>
  <section class="about-section relative overflow-hidden bg-charcoal py-32">
    <!-- Animated Background -->
    <div class="absolute inset-0 opacity-10">
      <div class="bg-pattern"></div>
    </div>

    <div class="section-container relative z-10">
      <div class="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <!-- Left: Image/Visual -->
        <div class="about-visual relative">
          <div class="image-container relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10">
            <!-- Add your gym photo here: /public/images/about/gym-facility.jpg -->
            <div class="aspect-[4/5] flex items-center justify-center">
              <div class="text-center p-8">
                <div class="heading-font text-7xl font-bold opacity-20">APEX</div>
                <div class="mt-4 text-base text-gray-500">
                  📸 Add your gym photo:<br/>
                  <code class="text-xs text-primary">/public/images/about/gym-facility.jpg</code>
                </div>
              </div>
            </div>
            <!-- Uncomment when you add image:
            <img
              src="/images/about/gym-facility.jpg"
              alt="State-of-the-art gym equipment"
              class="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            -->
          </div>

          <!-- Floating Stats Card -->
          <div class="stats-card absolute -right-8 bottom-8 rounded-xl bg-dark/90 p-6 shadow-2xl backdrop-blur-sm border border-primary/20">
            <div class="flex items-center gap-4">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <svg class="h-8 w-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <div class="heading-font text-3xl font-bold text-primary counter" data-target="10000">0</div>
                <div class="text-sm text-gray-400">Workouts Completed</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Content -->
        <div class="about-content flex flex-col justify-center">
          <div class="mb-4 inline-block">
            <span class="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary">
              About APEX
            </span>
          </div>

          <h2 class="heading-font reveal-text text-5xl font-bold leading-tight md:text-7xl">
            WHERE CHAMPIONS
            <span class="gradient-text block">ARE FORGED</span>
          </h2>

          <div class="reveal-content mt-8 space-y-6 text-lg leading-relaxed text-gray-300">
            <p>
              At APEX Gym, we don't just build bodies—we forge mindsets. Our state-of-the-art
              facility combines cutting-edge equipment with world-class training methodologies
              to push you beyond your limits.
            </p>
            <p>
              Whether you're a seasoned athlete or just beginning your fitness journey, our
              expert trainers and supportive community will help you unlock your true potential.
            </p>
          </div>

          <!-- Features List -->
          <div class="feature-list mt-12 grid gap-6 sm:grid-cols-2">
            <div class="feature-item flex items-start gap-4" v-for="feature in features" :key="feature.title">
              <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-white">{{ feature.title }}</h4>
                <p class="mt-1 text-sm text-gray-400">{{ feature.description }}</p>
              </div>
            </div>
          </div>

          <div class="mt-12">
            <button class="group relative overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,217,255,0.5)]">
              <span class="relative z-10">EXPLORE FACILITIES</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const features = [
  {
    title: 'Elite Equipment',
    description: 'Latest technology and premium gear',
  },
  {
    title: 'Expert Trainers',
    description: 'Certified professionals guiding you',
  },
  {
    title: '24/7 Access',
    description: 'Train on your schedule, anytime',
  },
  {
    title: 'Recovery Zone',
    description: 'Sauna, ice bath, and massage therapy',
  },
]

onMounted(() => {
  if (!import.meta.client) return

  gsap.registerPlugin(ScrollTrigger)

  // Animate visual container
  gsap.from('.about-visual', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 70%',
      end: 'bottom 20%',
      toggleActions: 'play none none reverse',
    },
    x: -100,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out',
  })

  // Animate content
  gsap.from('.about-content > *', {
    scrollTrigger: {
      trigger: '.about-content',
      start: 'top 70%',
    },
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out',
  })

  // Animate features
  gsap.from('.feature-item', {
    scrollTrigger: {
      trigger: '.feature-list',
      start: 'top 80%',
    },
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(1.7)',
  })

  // Floating animation for stats card
  gsap.to('.stats-card', {
    y: -10,
    duration: 2,
    ease: 'power1.inOut',
    repeat: -1,
    yoyo: true,
  })

  // Counter animation
  const counter = document.querySelector('.counter') as HTMLElement
  if (counter) {
    const target = parseInt(counter.getAttribute('data-target') || '0')
    const counterObj = { value: 0 }

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(counterObj, {
          value: target,
          duration: 2,
          ease: 'power1.out',
          onUpdate: () => {
            counter.textContent = Math.round(counterObj.value).toString()
          },
        })
      },
    })
  }
})
</script>

<style scoped>
.bg-pattern {
  background-image:
    linear-gradient(30deg, #1a1a1a 12%, transparent 12.5%, transparent 87%, #1a1a1a 87.5%, #1a1a1a),
    linear-gradient(150deg, #1a1a1a 12%, transparent 12.5%, transparent 87%, #1a1a1a 87.5%, #1a1a1a),
    linear-gradient(30deg, #1a1a1a 12%, transparent 12.5%, transparent 87%, #1a1a1a 87.5%, #1a1a1a),
    linear-gradient(150deg, #1a1a1a 12%, transparent 12.5%, transparent 87%, #1a1a1a 87.5%, #1a1a1a);
  background-size: 80px 140px;
  background-position: 0 0, 0 0, 40px 70px, 40px 70px;
  height: 100%;
  width: 100%;
}
</style>
