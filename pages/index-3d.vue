<template>
  <div class="landing-page">
    <!-- Navigation -->
    <Navigation />

    <!-- Hero Section with 3D -->
    <Hero3D />

    <!-- About Section -->
    <AboutSection />

    <!-- Services Section -->
    <ServicesSection />

    <!-- Trainers Section -->
    <TrainersSection />

    <!-- CTA Section -->
    <CTASection />

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import Hero3D from '~/components/sections/Hero3D.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ServicesSection from '~/components/sections/ServicesSection.vue'
import TrainersSection from '~/components/sections/TrainersSection.vue'
import CTASection from '~/components/sections/CTASection.vue'
import FooterSection from '~/components/sections/FooterSection.vue'
import Navigation from '~/components/Navigation.vue'

// Set page meta
useHead({
  title: 'APEX Gym - Unleash Your Power',
  meta: [
    {
      name: 'description',
      content: 'Transform your body and mind at APEX Gym. State-of-the-art 3D immersive fitness experience with world-class trainers.',
    },
  ],
})

onMounted(() => {
  // Smooth scroll setup
  if (import.meta.client) {
    document.documentElement.style.scrollBehavior = 'smooth'
  }
})
</script>

<style scoped>
.landing-page {
  position: relative;
  overflow-x: hidden;
}
</style>
