<template>
  <nav
    class="nav-bar fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="{ 'bg-dark/95 backdrop-blur-lg shadow-lg': isScrolled }"
  >
    <div class="section-container">
      <div class="flex items-center justify-between py-6">
        <!-- Logo -->
        <a href="/" class="logo-link group flex items-center gap-3">
          <div class="relative h-12 w-12">
            <div class="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-secondary opacity-20 blur-sm transition-all duration-300 group-hover:opacity-40 group-hover:blur-md"></div>
            <div class="relative flex h-full w-full items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
              <span class="heading-font text-2xl font-bold text-dark">A</span>
            </div>
          </div>
          <span class="heading-font text-2xl font-bold text-white">
            APEX <span class="text-primary">GYM</span>
          </span>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden items-center gap-8 lg:flex">
          <a
            v-for="item in menuItems"
            :key="item.name"
            :href="item.href"
            class="nav-link relative py-2 text-sm font-semibold uppercase tracking-wider text-gray-300 transition-colors duration-300 hover:text-primary"
          >
            {{ item.name }}
            <span class="nav-underline absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300"></span>
          </a>
        </div>

        <!-- CTA Button -->
        <div class="hidden items-center gap-4 lg:flex">
          <button class="rounded-full bg-primary px-6 py-3 font-bold text-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,217,255,0.5)]">
            JOIN NOW
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <button
          class="mobile-menu-btn flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-lg bg-primary/10 transition-all duration-300 hover:bg-primary/20 lg:hidden"
          @click="toggleMenu"
          :class="{ 'active': isMobileMenuOpen }"
        >
          <span class="menu-line h-0.5 w-6 bg-primary transition-all duration-300"></span>
          <span class="menu-line h-0.5 w-6 bg-primary transition-all duration-300"></span>
          <span class="menu-line h-0.5 w-6 bg-primary transition-all duration-300"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div
      class="mobile-menu overflow-hidden transition-all duration-500 lg:hidden"
      :class="{ 'max-h-[600px] opacity-100': isMobileMenuOpen, 'max-h-0 opacity-0': !isMobileMenuOpen }"
    >
      <div class="border-t border-gray-800 bg-charcoal/95 px-4 py-8 backdrop-blur-lg">
        <div class="flex flex-col gap-4">
          <a
            v-for="item in menuItems"
            :key="item.name"
            :href="item.href"
            class="rounded-lg px-4 py-3 text-center font-semibold uppercase tracking-wider text-gray-300 transition-all duration-300 hover:bg-primary/10 hover:text-primary"
            @click="toggleMenu"
          >
            {{ item.name }}
          </a>
          <button class="mt-4 rounded-full bg-primary px-6 py-4 font-bold text-dark transition-all duration-300 hover:scale-105">
            JOIN NOW
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const menuItems = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Programs', href: '#programs' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Contact', href: '#contact' },
]

const toggleMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener('scroll', handleScroll)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
.nav-link:hover .nav-underline {
  width: 100%;
}

.mobile-menu-btn.active .menu-line:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.mobile-menu-btn.active .menu-line:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active .menu-line:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}
</style>
