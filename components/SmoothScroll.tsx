'use client'

import { ReactLenis, useLenis } from 'lenis/react'
import { ReactNode, useEffect } from 'react'
import { ScrollTrigger } from '@/hooks/useGsap'

function LenisScrollTriggerSync() {
  useLenis((lenis) => {
    // Sync every Lenis scroll frame to GSAP ScrollTrigger
    ScrollTrigger.update()
  })
  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  // Refresh ScrollTrigger after Lenis finishes initial setup
  useEffect(() => {
    const timeout = setTimeout(() => ScrollTrigger.refresh(), 100)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.07,
        duration: 1.2,
        syncTouch: true,
        touchMultiplier: 1.5,
      }}
    >
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}
