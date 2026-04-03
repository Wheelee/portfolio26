import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimations() {
  useEffect(() => {
    // Wait for DOM to be ready
    const timeout = setTimeout(() => {
      initAnimations()
    }, 200)

    return () => {
      clearTimeout(timeout)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])
}

function initAnimations() {
  // ═══════════════════════════════════════════════════════
  // HERO ANIMATIONS
  // ═══════════════════════════════════════════════════════
  
  // Hero label
  gsap.to('.hero-label', {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.3,
    ease: 'power3.out'
  })

  // Hero name - stagger reveal
  gsap.to('.hero-name-text', {
    y: 0,
    duration: 1.2,
    stagger: 0.15,
    delay: 0.5,
    ease: 'power4.out'
  })

  // Hero statement
  gsap.to('.hero-statement', {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 1.2,
    ease: 'power3.out'
  })

  // Hero scroll indicator
  gsap.to('.hero-scroll-indicator', {
    opacity: 1,
    duration: 1,
    delay: 1.8,
    ease: 'power2.out'
  })

  // Chrome orb entrance
  gsap.from('.chrome-orb', {
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    delay: 0.5,
    ease: 'elastic.out(1, 0.5)'
  })

  // Orb parallax on scroll
  gsap.to('.chrome-orb-wrapper', {
    y: -100,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  })

  // ═══════════════════════════════════════════════════════
  // ABOUT SECTION
  // ═══════════════════════════════════════════════════════
  
  // Watermark number
  gsap.to('.about-watermark', {
    opacity: 1,
    scale: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.about-watermark', { scale: 0.9 })

  // Bio text
  gsap.to('.about-bio', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-bio',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.about-bio', { y: 40 })

  // Bio secondary
  gsap.to('.about-bio-secondary', {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-bio-secondary',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.about-bio-secondary', { y: 40 })

  // Stat cards
  gsap.to('.about-stat-card', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-stats',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  })

  // ═══════════════════════════════════════════════════════
  // STACK SECTION
  // ═══════════════════════════════════════════════════════
  
  // Title clip reveal
  gsap.to('.stack-title', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.stack-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Subtitle
  gsap.to('.stack-subtitle', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 0.3,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.stack-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.stack-subtitle', { y: 20 })

  // Category cards
  gsap.to('.stack-category', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.stack-scroll-container',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  })

  // ═══════════════════════════════════════════════════════
  // EXPERIENCE SECTION
  // ═══════════════════════════════════════════════════════
  
  // Title clip reveal
  gsap.to('.experience-title', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.experience-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Subtitle
  gsap.to('.experience-subtitle', {
    opacity: 1,
    duration: 0.8,
    delay: 0.4,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.experience-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Experience items
  gsap.to('.experience-item', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.experience-timeline',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  })

  // ═══════════════════════════════════════════════════════
  // PROJECTS SECTION
  // ═══════════════════════════════════════════════════════
  
  // Title left clip reveal
  gsap.to('.projects-title-left', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.projects-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Title right clip reveal
  gsap.to('.projects-title-right', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    delay: 0.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.projects-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Project cards
  gsap.to('.project-card', {
    opacity: 1,
    y: 0,
    rotation: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.projects-list',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  })

  // ═══════════════════════════════════════════════════════
  // FORMATION SECTION
  // ═══════════════════════════════════════════════════════
  
  // Title clip reveal
  gsap.to('.formation-title', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.formation-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Formation cards
  gsap.to('.formation-card', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.formation-grid',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  })

  // ═══════════════════════════════════════════════════════
  // CONTACT SECTION
  // ═══════════════════════════════════════════════════════
  
  // Label
  gsap.to('.contact-label', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.contact-label', { y: 20 })

  // Title clip reveal
  gsap.to('.contact-title', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  })

  // Email
  gsap.to('.contact-email', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 0.3,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-email-wrapper',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.contact-email', { y: 30 })

  // Form groups
  gsap.to('.contact-form-group', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-form',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  })

  // Submit button
  gsap.to('.contact-submit', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    delay: 0.5,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-form',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  })

  gsap.set('.contact-submit', { y: 20 })

  // Social links
  gsap.to('.contact-social-link', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-socials',
      start: 'top 90%',
      toggleActions: 'play none none reverse'
    }
  })
}

export default useScrollAnimations
