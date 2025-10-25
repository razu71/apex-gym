/**
 * Performance optimization utilities for 3D and animation-heavy pages
 */

export const usePerformance = () => {
  /**
   * Check if device supports WebGL (required for Three.js)
   */
  const checkWebGLSupport = (): boolean => {
    if (!import.meta.client) return false

    try {
      const canvas = document.createElement('canvas')
      return !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      )
    } catch (e) {
      return false
    }
  }

  /**
   * Detect device performance tier
   */
  const getPerformanceTier = (): 'high' | 'medium' | 'low' => {
    if (!import.meta.client) return 'high'

    const hasWebGL = checkWebGLSupport()
    const cores = navigator.hardwareConcurrency || 2
    const memory = (navigator as any).deviceMemory || 4

    // High performance: WebGL + 4+ cores + 4GB+ RAM
    if (hasWebGL && cores >= 4 && memory >= 4) return 'high'

    // Medium performance: WebGL + decent specs
    if (hasWebGL && cores >= 2 && memory >= 2) return 'medium'

    // Low performance: everything else
    return 'low'
  }

  /**
   * Check if device is mobile
   */
  const isMobile = (): boolean => {
    if (!import.meta.client) return false

    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    )
  }

  /**
   * Check if user prefers reduced motion
   */
  const prefersReducedMotion = (): boolean => {
    if (!import.meta.client) return false

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  /**
   * Get optimal animation settings based on device
   */
  const getAnimationSettings = () => {
    const tier = getPerformanceTier()
    const mobile = isMobile()
    const reducedMotion = prefersReducedMotion()

    if (reducedMotion) {
      return {
        enableAnimations: false,
        enable3D: false,
        particleCount: 0,
        shadowQuality: 'none',
      }
    }

    if (tier === 'low' || mobile) {
      return {
        enableAnimations: true,
        enable3D: false,
        particleCount: 100,
        shadowQuality: 'low',
        pixelRatio: 1,
      }
    }

    if (tier === 'medium') {
      return {
        enableAnimations: true,
        enable3D: true,
        particleCount: 500,
        shadowQuality: 'medium',
        pixelRatio: Math.min(window.devicePixelRatio, 1.5),
      }
    }

    return {
      enableAnimations: true,
      enable3D: true,
      particleCount: 1000,
      shadowQuality: 'high',
      pixelRatio: Math.min(window.devicePixelRatio, 2),
    }
  }

  /**
   * Throttle function calls for performance
   */
  const throttle = <T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): ((...args: Parameters<T>) => void) => {
    let lastCall = 0
    return (...args: Parameters<T>) => {
      const now = Date.now()
      if (now - lastCall >= delay) {
        lastCall = now
        func(...args)
      }
    }
  }

  /**
   * Debounce function calls
   */
  const debounce = <T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): ((...args: Parameters<T>) => void) => {
    let timeoutId: ReturnType<typeof setTimeout>
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func(...args), delay)
    }
  }

  /**
   * Lazy load images with Intersection Observer
   */
  const lazyLoadImage = (img: HTMLImageElement, src: string) => {
    if (!import.meta.client) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            img.src = src
            img.classList.add('loaded')
            observer.unobserve(img)
          }
        })
      },
      { rootMargin: '50px' }
    )

    observer.observe(img)
  }

  /**
   * Preload critical assets
   */
  const preloadAssets = (assets: string[]) => {
    if (!import.meta.client) return

    assets.forEach((asset) => {
      const link = document.createElement('link')
      link.rel = 'preload'

      if (asset.endsWith('.woff2') || asset.endsWith('.woff')) {
        link.as = 'font'
        link.type = 'font/woff2'
        link.crossOrigin = 'anonymous'
      } else if (asset.match(/\.(jpg|jpeg|png|webp|avif)$/)) {
        link.as = 'image'
      } else if (asset.endsWith('.glb') || asset.endsWith('.gltf')) {
        link.as = 'fetch'
        link.crossOrigin = 'anonymous'
      }

      link.href = asset
      document.head.appendChild(link)
    })
  }

  /**
   * Monitor FPS for performance tracking
   */
  const monitorFPS = (callback: (fps: number) => void) => {
    if (!import.meta.client) return

    let lastTime = performance.now()
    let frames = 0

    const checkFPS = () => {
      frames++
      const currentTime = performance.now()

      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frames * 1000) / (currentTime - lastTime))
        callback(fps)
        frames = 0
        lastTime = currentTime
      }

      requestAnimationFrame(checkFPS)
    }

    checkFPS()
  }

  return {
    checkWebGLSupport,
    getPerformanceTier,
    isMobile,
    prefersReducedMotion,
    getAnimationSettings,
    throttle,
    debounce,
    lazyLoadImage,
    preloadAssets,
    monitorFPS,
  }
}
