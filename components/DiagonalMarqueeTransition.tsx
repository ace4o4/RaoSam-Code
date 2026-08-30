'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'

export function DiagonalMarqueeTransition() {
  const containerRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !marqueeRef.current) return

    // Subtle parallax effect on the whole container when scrolling past it
    gsap.fromTo(containerRef.current, 
      { y: 50 },
      { 
        y: -50, 
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    )
  }, [])

  const words = [
    "CREATIVE DEVELOPER",
    "SYSTEM ARCHITECT", 
    "FULL STACK ENGINEER",
    "DESIGN THINKER",
    "PROBLEM SOLVER"
  ]

  // Create a massively long array for seamless looping on ultra-wide screens
  const repeatedWords = [...words, ...words, ...words, ...words, ...words, ...words, ...words, ...words]

  return (
    <div 
      ref={containerRef}
      style={{
        width: '100%',
        position: 'relative',
        margin: '2rem 0', // Reduced from 8rem to remove excess whitespace
        zIndex: 5,
        height: 'clamp(200px, 20vw, 300px)', // Fixed height for absolute children
        overflow: 'hidden',
      }}
    >
      {/* A second background tape going the other way to form a cool cross or layered effect */}
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '-25vw', // Shift left to center the 150vw tape
          width: '150vw',
          transform: 'translateY(-50%) rotate(2deg)',
          background: 'var(--text)',
          display: 'flex',
          overflow: 'hidden',
          padding: '0.8rem 0',
          zIndex: 1,
          opacity: 0.95
        }}
      >
        <div 
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            animation: 'marquee-right 40s linear infinite',
            width: 'max-content'
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <span 
              key={i}
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '1rem',
                fontWeight: 800,
                color: 'var(--bg)',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                paddingRight: '3rem'
              }}
            >
              // CAUTION: HIGH PERFORMANCE CODE // 
            </span>
          ))}
        </div>
      </div>

      {/* The Diagonal Tape (Yellow) */}
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '-25vw', // Shift left to center the 150vw tape
          width: '150vw', 
          transform: 'translateY(-50%) rotate(-4deg)',
          background: 'var(--accent)',
          borderTop: '2px solid var(--text)',
          borderBottom: '2px solid var(--text)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          display: 'flex',
          overflow: 'hidden',
          padding: '1.5rem 0',
          zIndex: 2
        }}
      >
        <div 
          ref={marqueeRef}
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            animation: 'marquee-left 30s linear infinite',
            width: 'max-content'
          }}
        >
          {repeatedWords.map((word, i) => (
            <div 
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                paddingRight: '2rem'
              }}
            >
              <span 
                style={{
                  fontFamily: 'var(--display-font)',
                  fontSize: 'clamp(3rem, 5vw, 4rem)',
                  color: 'var(--text)',
                  textTransform: 'uppercase',
                  lineHeight: 1
                }}
              >
                {word}
              </span>
              {/* Separator Doodle */}
              <DoodleDecoration 
                type="burst" 
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  color: 'var(--bg)',
                  opacity: 0.8
                }} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
