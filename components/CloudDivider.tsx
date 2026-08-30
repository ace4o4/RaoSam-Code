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
          width: '80vw',
          height: 'auto',
          stroke: 'var(--text)',
          fill: 'none',
          strokeWidth: '6',
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }}
        viewBox="0 0 500 100"
      >
        {/* Chaotic scribble divider */}
        <path d="M 0,50 Q 25,10 50,50 T 100,50 T 150,50 T 200,50 T 250,50 T 300,50 T 350,50 T 400,50 T 450,50 T 500,50" />
      </svg>
    </div>
  )
}
