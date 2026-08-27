'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'

export function CloudDivider() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Gentle parallax floating effect on scroll
      gsap.to('.cloud-svg', {
        x: '15vw', // Drift right
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <div 
      ref={ref}
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        padding: '4rem 0',
        opacity: 0.5,
        overflow: 'hidden' // prevent horizontal scroll from parallax
      }}
    >
      <svg 
        className="cloud-svg"
        style={{
          width: 'min(200px, 60vw)',
          height: 'auto',
          stroke: 'var(--text-muted)',
          fill: 'none',
          strokeWidth: '2',
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }}
        viewBox="0 0 200 100"
      >
        {/* Hand-drawn scribble cloud path */}
        <path d="M 50,60 
                 C 40,60 30,50 35,35 
                 C 30,20 50,15 65,25 
                 C 75,5 110,5 125,25 
                 C 145,15 170,25 160,45 
                 C 180,50 170,70 150,65 
                 C 140,80 110,80 100,65 
                 C 80,75 60,75 50,60 Z" />
      </svg>
    </div>
  )
}
