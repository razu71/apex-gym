<template>
  <footer class="footer-section relative overflow-hidden bg-charcoal pt-20 pb-8">
    <!-- Parallax Background -->
    <div class="parallax-stars absolute inset-0 opacity-20"></div>

    <div class="section-container relative z-10">
      <!-- Main Footer Content -->
      <div class="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">
        <!-- Brand Column -->
        <div class="brand-column">
          <h3 class="heading-font mb-6 text-4xl font-bold">
            <span class="gradient-text">APEX</span> GYM
          </h3>
          <p class="mb-6 text-gray-400">
            Transform your body and mind at the most advanced fitness facility in the city.
          </p>
          <!-- Social Links -->
          <div class="flex gap-4">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 hover:bg-primary hover:scale-110 hover:shadow-[0_0_20px_rgba(0,217,255,0.5)]"
            >
              <svg class="h-5 w-5 text-primary transition-colors hover:text-dark" fill="currentColor" viewBox="0 0 24 24">
                <path :d="social.icon" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="links-column">
          <h4 class="heading-font mb-6 text-xl font-bold text-white">Quick Links</h4>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.name">
              <a
                :href="link.url"
                class="group inline-flex items-center text-gray-400 transition-colors duration-300 hover:text-primary"
              >
                <svg class="mr-2 h-4 w-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
                {{ link.name }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Programs -->
        <div class="programs-column">
          <h4 class="heading-font mb-6 text-xl font-bold text-white">Programs</h4>
          <ul class="space-y-3">
            <li v-for="program in programs" :key="program.name">
              <a
                :href="program.url"
                class="group inline-flex items-center text-gray-400 transition-colors duration-300 hover:text-primary"
              >
                <svg class="mr-2 h-4 w-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
                {{ program.name }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="contact-column">
          <h4 class="heading-font mb-6 text-xl font-bold text-white">Get In Touch</h4>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <svg class="mt-1 h-5 w-5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="text-gray-400">123 Fitness Street<br>New York, NY 10001</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="h-5 w-5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@apexgym.com" class="text-gray-400 transition-colors hover:text-primary">info@apexgym.com</a>
            </li>
            <li class="flex items-center gap-3">
              <svg class="h-5 w-5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+15551234567" class="text-gray-400 transition-colors hover:text-primary">+1 (555) 123-4567</a>
            </li>
          </ul>

          <!-- Hours -->
          <div class="mt-6 rounded-xl bg-primary/5 p-4">
            <h5 class="mb-2 font-bold text-primary">Opening Hours</h5>
            <p class="text-sm text-gray-400">Monday - Friday: 5AM - 11PM</p>
            <p class="text-sm text-gray-400">Saturday - Sunday: 6AM - 10PM</p>
          </div>
        </div>
      </div>

      <!-- Newsletter -->
      <div class="newsletter-section border-t border-gray-800 py-12">
        <div class="mx-auto max-w-3xl text-center">
          <h3 class="heading-font mb-4 text-3xl font-bold text-white">
            Stay <span class="gradient-text">Connected</span>
          </h3>
          <p class="mb-6 text-gray-400">
            Get fitness tips, exclusive offers, and motivation delivered to your inbox
          </p>
          <form class="flex flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              class="flex-1 rounded-full bg-dark px-6 py-4 text-white placeholder-gray-500 outline-none ring-2 ring-gray-800 transition-all duration-300 focus:ring-primary"
            />
            <button
              type="submit"
              class="rounded-full bg-primary px-8 py-4 font-bold text-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,217,255,0.5)]"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-gray-800 pt-8">
        <div class="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>&copy; 2025 APEX Gym. All rights reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="transition-colors hover:text-primary">Privacy Policy</a>
            <a href="#" class="transition-colors hover:text-primary">Terms of Service</a>
            <a href="#" class="transition-colors hover:text-primary">Cookie Policy</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const socials = [
  {
    name: 'Instagram',
    url: '#',
    icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    name: 'Facebook',
    url: '#',
    icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    name: 'Twitter',
    url: '#',
    icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
  },
  {
    name: 'YouTube',
    url: '#',
    icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
]

const quickLinks = [
  { name: 'About Us', url: '#' },
  { name: 'Membership', url: '#' },
  { name: 'Classes', url: '#' },
  { name: 'Trainers', url: '#' },
  { name: 'Blog', url: '#' },
  { name: 'Contact', url: '#' },
]

const programs = [
  { name: 'Strength Training', url: '#' },
  { name: 'HIIT Classes', url: '#' },
  { name: 'Personal Training', url: '#' },
  { name: 'Yoga & Mobility', url: '#' },
  { name: 'Nutrition Coaching', url: '#' },
  { name: 'Athletic Performance', url: '#' },
]

onMounted(() => {
  if (!import.meta.client) return

  gsap.registerPlugin(ScrollTrigger)

  // Parallax stars effect
  gsap.to('.parallax-stars', {
    scrollTrigger: {
      trigger: '.footer-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
    y: -100,
    ease: 'none',
  })

  // Animate footer columns
  gsap.from('.footer-section > div > div > div', {
    scrollTrigger: {
      trigger: '.footer-section',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
  })
})
</script>

<style scoped>
.parallax-stars {
  background-image: radial-gradient(2px 2px at 20px 30px, #eee, transparent),
    radial-gradient(2px 2px at 60px 70px, #00d9ff, transparent),
    radial-gradient(1px 1px at 50px 50px, #fff, transparent),
    radial-gradient(1px 1px at 130px 80px, #00d9ff, transparent),
    radial-gradient(2px 2px at 90px 10px, #fff, transparent);
  background-size: 200px 200px;
  background-repeat: repeat;
}
</style>
