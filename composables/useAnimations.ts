import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useAnimations = () => {
  const initGSAP = () => {
    if (import.meta.client) {
      gsap.registerPlugin(ScrollTrigger)
    }
  }

  // Text reveal animation
  const revealText = (element: HTMLElement | string, options = {}) => {
    const defaults = {
      duration: 1,
      y: 100,
      opacity: 0,
      ease: 'power4.out',
      stagger: 0.05,
    }

    return gsap.from(element, { ...defaults, ...options })
  }

  // Section fade in with scroll trigger
  const fadeInSection = (element: HTMLElement | string, options = {}) => {
    const defaults = {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
    }

    return gsap.from(element, { ...defaults, ...options })
  }

  // Scale animation with scroll
  const scaleOnScroll = (element: HTMLElement | string, options = {}) => {
    const defaults = {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
      },
      scale: 0.8,
      opacity: 0,
    }

    return gsap.from(element, { ...defaults, ...options })
  }

  // Parallax effect
  const parallax = (element: HTMLElement | string, speed = 0.5) => {
    return gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: (i, target) => -ScrollTrigger.maxScroll(window) * speed,
      ease: 'none',
    })
  }

  // Stagger cards animation
  const staggerCards = (elements: HTMLElement[] | string, options = {}) => {
    const defaults = {
      scrollTrigger: {
        trigger: elements,
        start: 'top 75%',
      },
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    }

    return gsap.from(elements, { ...defaults, ...options })
  }

  // Hero entrance animation
  const heroEntrance = (timeline: GSAPTimeline) => {
    return timeline
      .from('.hero-title', {
        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      })
      .from(
        '.hero-subtitle',
        {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.6'
      )
      .from(
        '.hero-cta',
        {
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
        },
        '-=0.4'
      )
  }

  // Mouse parallax for elements
  const mouseParallax = (element: HTMLElement, strength = 20) => {
    if (!import.meta.client) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window

      const xPos = (clientX / innerWidth - 0.5) * strength
      const yPos = (clientY / innerHeight - 0.5) * strength

      gsap.to(element, {
        x: xPos,
        y: yPos,
        duration: 0.5,
        ease: 'power2.out',
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => window.removeEventListener('mousemove', handleMouseMove)
  }

  // Cleanup ScrollTrigger instances
  const killScrollTriggers = () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }

  return {
    initGSAP,
    revealText,
    fadeInSection,
    scaleOnScroll,
    parallax,
    staggerCards,
    heroEntrance,
    mouseParallax,
    killScrollTriggers,
  }
}
