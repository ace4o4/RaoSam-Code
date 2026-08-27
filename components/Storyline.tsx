'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'

export function Storyline() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    if (!pathRef.current || !svgRef.current) return

    const path = pathRef.current
    const length = path.getTotalLength()
    
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    })

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        }
      })
    }, svgRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.6 // Increased opacity
      }}
    >
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        style={{ overflow: 'visible' }}
      >
        <path
          ref={pathRef}
          // The line snakes back and forth across the screen width (X: 10% to 90%)
          d="M 10,0 
             Q 90,500 50,1000 
             T 90,2000 
             Q 10,3000 50,4000 
             T 10,5000
             Q 90,6000 50,7000
             T 90,8000
             Q 10,9000 50,10000"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
