<template>
  <section class="hero-section relative h-screen w-full overflow-hidden bg-dark">
    <!-- Three.js Canvas -->
    <div class="absolute inset-0 z-0">
      <ClientOnly>
        <TresCanvas v-bind="gl" class="h-full w-full">
          <TresPerspectiveCamera :position="[0, 0, 8]" :look-at="[0, 0, 0]" />

          <!-- Lighting -->
          <TresAmbientLight :intensity="0.3" />
          <TresSpotLight
            :position="[10, 10, 10]"
            :intensity="1.5"
            :angle="0.3"
            :penumbra="0.5"
            :color="primaryColor"
          />
          <TresSpotLight
            :position="[-10, -10, 5]"
            :intensity="1"
            :color="secondaryColor"
          />

          <!-- Floating Dumbbell -->
          <TresMesh ref="dumbbellRef" :position="[2, 1, 0]">
            <TresCylinderGeometry :args="[0.3, 0.3, 2, 16]" />
            <TresMeshStandardMaterial
              :color="0x888888"
              :metalness="0.9"
              :roughness="0.2"
            />
          </TresMesh>

          <!-- Floating Sphere (Kettlebell) -->
          <TresMesh ref="kettlebellRef" :position="[-2.5, -1, 0]">
            <TresSphereGeometry :args="[0.6, 32, 32]" />
            <TresMeshStandardMaterial
              :color="0x333333"
              :metalness="0.8"
              :roughness="0.3"
            />
          </TresMesh>

          <!-- Geometric Shapes -->
          <TresMesh ref="torusRef" :position="[0, -2, -2]">
            <TresTorusGeometry :args="[1.5, 0.1, 16, 100]" />
            <TresMeshStandardMaterial
              :color="primaryColor"
              :emissive="primaryColor"
              :emissiveIntensity="0.5"
              :metalness="0.7"
            />
          </TresMesh>

          <!-- Particle System -->
          <TresPoints ref="particlesRef">
            <TresBufferGeometry>
              <TresBufferAttribute
                :attach="['attributes', 'position']"
                :array="particlePositions"
                :count="particlePositions.length / 3"
                :itemSize="3"
              />
            </TresBufferGeometry>
            <TresPointsMaterial
              :color="primaryColor"
              :size="0.02"
              :transparent="true"
              :opacity="0.6"
            />
          </TresPoints>

          <!-- Orbit Controls (subtle) -->
          <OrbitControls
            :enableZoom="false"
            :enablePan="false"
            :autoRotate="true"
            :autoRotateSpeed="0.5"
          />
        </TresCanvas>
      </ClientOnly>
    </div>

    <!-- Content Overlay -->
    <div class="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
      <div class="hero-content max-w-5xl">
        <h1 class="hero-title heading-font text-7xl font-bold leading-none md:text-9xl">
          <span class="gradient-text">UNLEASH</span><br />
          YOUR POWER
        </h1>

        <p class="hero-subtitle mt-6 text-lg font-light tracking-wide text-gray-300 md:text-2xl">
          Transform Your Body. Elevate Your Mind. Dominate Your Goals.
        </p>

        <div class="hero-cta mt-12 flex flex-wrap justify-center gap-6">
          <button class="group relative overflow-hidden rounded-full bg-primary px-10 py-4 text-lg font-bold text-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,217,255,0.6)]">
            <span class="relative z-10">JOIN NOW</span>
            <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
          </button>

          <button class="rounded-full border-2 border-primary px-10 py-4 text-lg font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-dark hover:shadow-[0_0_40px_rgba(0,217,255,0.4)]">
            FREE TRIAL
          </button>
        </div>

        <!-- Stats -->
        <div class="mt-20 grid grid-cols-3 gap-8 border-t border-gray-800 pt-8">
          <div class="stat-item">
            <div class="heading-font text-5xl font-bold text-primary">500+</div>
            <div class="mt-2 text-sm uppercase tracking-wider text-gray-400">Members</div>
          </div>
          <div class="stat-item">
            <div class="heading-font text-5xl font-bold text-primary">15+</div>
            <div class="mt-2 text-sm uppercase tracking-wider text-gray-400">Trainers</div>
          </div>
          <div class="stat-item">
            <div class="heading-font text-5xl font-bold text-primary">24/7</div>
            <div class="mt-2 text-sm uppercase tracking-wider text-gray-400">Access</div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs uppercase tracking-widest text-gray-500">Scroll</span>
          <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { OrbitControls } from '@tresjs/cientos'
import { gsap } from 'gsap'

const primaryColor = 0x00d9ff
const secondaryColor = 0xff6b35

// Three.js refs
const dumbbellRef = ref()
const kettlebellRef = ref()
const torusRef = ref()
const particlesRef = ref()

// Canvas config
const gl = {
  clearColor: '#0a0a0a',
  shadows: true,
  alpha: false,
  powerPreference: 'high-performance',
  antialias: true,
}

// Generate particle positions
const particleCount = 1000
const particlePositions = new Float32Array(particleCount * 3)
for (let i = 0; i < particleCount * 3; i++) {
  particlePositions[i] = (Math.random() - 0.5) * 20
}

// Animation
let animationFrame: number

onMounted(() => {
  // GSAP Timeline for hero entrance
  const { heroEntrance } = useAnimations()
  const tl = gsap.timeline({ delay: 0.3 })
  heroEntrance(tl)

  // Animate stats
  gsap.from('.stat-item', {
    scrollTrigger: {
      trigger: '.stat-item',
      start: 'top 90%',
    },
    scale: 0.5,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.7)',
  })

  // 3D object animations
  const animate = () => {
    if (dumbbellRef.value) {
      dumbbellRef.value.rotation.x += 0.005
      dumbbellRef.value.rotation.y += 0.01
      dumbbellRef.value.position.y = 1 + Math.sin(Date.now() * 0.001) * 0.3
    }

    if (kettlebellRef.value) {
      kettlebellRef.value.rotation.y += 0.008
      kettlebellRef.value.position.y = -1 + Math.cos(Date.now() * 0.0015) * 0.4
    }

    if (torusRef.value) {
      torusRef.value.rotation.x += 0.003
      torusRef.value.rotation.z += 0.002
    }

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
.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 50%, rgba(0, 217, 255, 0.1) 0%, transparent 70%);
  pointer-events: none;
  z-index: 1;
}
</style>
