'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'

type DoodleType = 'arrow' | 'star' | 'underline' | 'circle' | 'cloud'

export function DoodleDecoration({
  type,
  style,
  className = ''
}: {
  type: DoodleType
  style?: React.CSSProperties
  className?: string
}) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return
    const paths = svgRef.current.querySelectorAll('path, circle, line')

    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const path = p as SVGGeometryElement
        // Calculate length
        const length = path.getTotalLength ? path.getTotalLength() : 1000 // Fallback length

        // Set initial state
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 1
        })

        // Draw it
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: svgRef.current,
            start: 'top 85%',
            once: true // Draw once
          }
        })
      })
    }, svgRef)

    return () => ctx.revert()
  }, [])

  const getDoodlePath = () => {
    switch (type) {
      case 'arrow':
        return <path d="M5,5 Q20,30 45,25 L35,15 M45,25 L35,35" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      case 'star':
        return <path d="M25,5 L30,20 L45,25 L30,30 L25,45 L20,30 L5,25 L20,20 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      case 'underline':
        return <path d="M5,20 Q50,25 95,20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      case 'circle':
        return <path d="M 50,5 A 45,45 0 1,1 49,5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      case 'cloud':
        return <path d="M 20,40 Q 10,20 30,15 Q 50,-5 70,15 Q 90,20 80,40 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    }
  }

  return (
    <svg
      ref={svgRef}
      className={`doodle-decoration ${className}`}
      viewBox="0 0 100 50"
      style={{
        overflow: 'visible',
        color: 'var(--accent)',
        position: 'absolute',
        pointerEvents: 'none',
        ...style
      }}
    >
      {getDoodlePath()}
    </svg>
  )
}
