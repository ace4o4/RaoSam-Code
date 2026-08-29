'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'

export function DarkStorySection() {
  const containerRef = useRef<HTMLElement>(null)
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const badgeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Reveal paragraphs one by one on scroll
      textRefs.current.forEach((el, index) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            }
          }
        )
      })

      // Spin the badge continuously
      if (badgeRef.current) {
        gsap.to(badgeRef.current, {
          rotation: 360,
          duration: 10,
          ease: 'none',
          repeat: -1
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="solid-bg solid-bg-black"
      style={{
        color: '#fff',
        padding: '6rem clamp(1.5rem, 6vw, 4rem)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        zIndex: 5
      }}
    >
      <div style={{ maxWidth: '800px', position: 'relative', width: '100%' }}>
        
        {/* Huge Pink Header */}
        <h2 
          className="doodle-font"
          style={{ 
            fontSize: 'clamp(4rem, 10vw, 8rem)', 
            color: '#ffb6c1', // Light pink
            lineHeight: 0.9,
            marginBottom: '3rem',
            textTransform: 'uppercase',
            position: 'relative',
            display: 'inline-block'
          }}
        >
          Who Am I?
          {/* A doodle underline that draws itself on scroll */}
          <DoodleDecoration 
            type="underline" 
            style={{ 
              width: '100%', 
              bottom: '-15px', 
              left: 0, 
              stroke: '#ffb6c1' 
            }} 
          />
        </h2>

        {/* Minimal Text Paragraphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <p 
            ref={el => { textRefs.current[0] = el }}
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
              lineHeight: 1.6,
              fontWeight: 500
            }}
          >
            I am a builder living at the intersection of logic and art. After spending years architecting robust backend systems, I discovered the joy of bringing interfaces to life through creative coding and WebGL.
          </p>
          <p 
            ref={el => { textRefs.current[1] = el }}
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
              lineHeight: 1.6,
              fontWeight: 500
            }}
          >
            It's not just about writing code; it's a methodology. Finding the exact middle ground between performance and aesthetics, between rigid engineering and chaotic creativity.
          </p>
          <p 
            ref={el => { textRefs.current[2] = el }}
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
              lineHeight: 1.6,
              fontWeight: 500
            }}
          >
            Code is my canvas, and every product I ship is an expression of pushing boundaries—without ever compromising on the user experience.
          </p>
        </div>

      </div>

      {/* Spinning Circular Badge */}
      <div 
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: 'clamp(1rem, 5vw, 4rem)',
          width: '120px',
          height: '120px',
        }}
      >
        <div ref={badgeRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
          {/* Circular Text (SVG path text) */}
          <svg viewBox="0 0 100 100" width="120" height="120">
            <defs>
              <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
            </defs>
            {/* White background circle for the badge */}
            <circle cx="50" cy="50" r="48" fill="#fff" />
            {/* Yellow inner face circle */}
            <circle cx="50" cy="50" r="25" fill="#e4ff00" />
            
            {/* Smiley face inside */}
            <g stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none">
              <path d="M 42,45 Q 45,42 48,45" /> {/* Left Eye blink */}
              <path d="M 52,45 Q 55,42 58,45" /> {/* Right Eye blink */}
              <path d="M 40,55 Q 50,65 60,55" /> {/* Smile */}
            </g>

            {/* Circular text wrapping around */}
            <text fill="#000" fontSize="12" fontWeight="bold" fontFamily="var(--font-inter)" letterSpacing="2">
              <textPath href="#circlePath" startOffset="0%">
                CREATIVE CODER * WEBGL WIZARD * 
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  )
}
