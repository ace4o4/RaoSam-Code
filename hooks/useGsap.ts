'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once at module level
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Replace the per-component IntersectionObserver pattern.
 * Animates all `.reveal` children inside `ref` when they scroll into view.
 */
export function useScrollReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reveals = el.querySelectorAll('.reveal')
    reveals.forEach((child) => {
      gsap.set(child, { opacity: 0, y: 40 })

      gsap.to(child, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: child,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      })
    })

    // Staggered children: add incremental delay per .stagger > *
    el.querySelectorAll('.stagger').forEach((parent) => {
      const kids = parent.children
      for (let i = 0; i < kids.length; i++) {
        const child = kids[i] as HTMLElement
        gsap.set(child, { opacity: 0, y: 30 })
        gsap.to(child, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: parent,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (el.contains(t.trigger as Element)) t.kill()
      })
    }
  }, [ref])
}

export { gsap, ScrollTrigger }
