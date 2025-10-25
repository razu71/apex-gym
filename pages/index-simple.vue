<template>
  <div class="min-h-screen bg-dark">
    <!-- Simple Hero Test -->
    <section class="hero-section relative flex h-screen w-full items-center justify-center overflow-hidden bg-dark">
      <!-- Gradient Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>

      <!-- Content -->
      <div class="relative z-10 px-4 text-center">
        <h1 class="heading-font text-7xl font-bold leading-none text-white md:text-9xl">
          <span class="gradient-text">UNLEASH</span><br />
          YOUR POWER
        </h1>

        <p class="mt-6 text-lg font-light text-gray-300 md:text-2xl">
          Transform Your Body. Elevate Your Mind.
        </p>

        <div class="mt-12 flex justify-center gap-6">
          <button class="rounded-full bg-primary px-10 py-4 font-bold text-dark">
            JOIN NOW
          </button>
        </div>
      </div>
    </section>

    <!-- About Section - Simple -->
    <section class="bg-charcoal py-32">
      <div class="section-container text-center">
        <h2 class="heading-font text-5xl font-bold text-white md:text-7xl">
          ABOUT <span class="gradient-text">APEX</span>
        </h2>
        <p class="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
          World-class gym with state-of-the-art equipment
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'APEX Gym - Test Page',
})
</script>
