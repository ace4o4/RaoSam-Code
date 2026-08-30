'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'

type DoodleType = 'arrow' | 'star' | 'underline' | 'circle' | 'cloud' | 'squiggle' | 'burst' | 'eye' | 'cool-cat' | 'smiley' | 'sparkle' | 'scribble-mess'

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
    const paths = svgRef.current.querySelectorAll('path, circle, line, rect')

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
        return <path d="M5,5 Q20,30 45,25 L35,15 M45,25 L35,35" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      case 'star':
        return <path d="M25,5 L30,20 L45,25 L30,30 L25,45 L20,30 L5,25 L20,20 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      case 'underline':
        return <path d="M5,20 Q50,30 95,15" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      case 'circle':
        return <path d="M 50,5 A 45,45 0 1,1 49,5 M 49,5 A 48,48 0 1,1 47,3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      case 'cloud':
        return <path d="M 20,40 Q 10,20 30,15 Q 50,-5 70,15 Q 90,20 80,40 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      case 'squiggle':
        return <path d="M 5,25 Q 15,5 25,25 T 45,25 T 65,25 T 85,25 T 95,25" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      case 'burst':
        return (
          <>
            <path d="M 50,20 L 50,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 50,80 L 50,95" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 20,50 L 5,50" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 80,50 L 95,50" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 28,28 L 15,15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 72,72 L 85,85" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 72,28 L 85,15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M 28,72 L 15,85" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </>
        )
      case 'eye':
        return (
          <>
            <path d="M 5,50 Q 50,10 95,50 Q 50,90 5,50 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <circle cx="50" cy="50" r="15" fill="currentColor" />
          </>
        )
      case 'cool-cat':
        return (
          <>
            {/* Ears and Head */}
            <path d="M 20,40 L 10,10 L 40,25 Q 50,20 60,25 L 90,10 L 80,40 Q 95,65 80,90 Q 50,100 20,90 Q 5,65 20,40 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
            {/* Sunglasses */}
            <path d="M 15,50 L 85,50 L 75,70 L 50,60 L 25,70 Z" fill="currentColor" />
            {/* Nose */}
            <path d="M 45,75 L 55,75 L 50,82 Z" fill="currentColor" />
            {/* Whiskers */}
            <path d="M 10,65 L -5,60 M 10,75 L -5,80 M 90,65 L 105,60 M 90,75 L 105,80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </>
        )
      case 'smiley':
        return (
          <>
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="5" />
            {/* Melting eyes */}
            <path d="M 30,30 Q 35,45 30,60" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <path d="M 70,30 Q 65,45 70,60" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            {/* Squiggly mouth */}
            <path d="M 25,75 Q 35,65 50,75 T 75,75" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </>
        )
      case 'sparkle':
        return (
          <path d="M 50,0 C 50,40 60,50 100,50 C 60,50 50,60 50,100 C 50,60 40,50 0,50 C 40,50 50,40 50,0 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        )
      case 'scribble-mess':
        return (
          <path d="M 10,10 Q 50,-10 90,20 T 20,80 T 80,90 T 10,50 T 90,50 T 40,10 T 60,80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        )
    }
  }

  return (
    <svg
      ref={svgRef}
      className={`doodle-decoration ${className}`}
      viewBox="0 0 100 100"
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
