'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'
import { HangingDoodleMarquee } from './HangingDoodleMarquee'

export function DarkStorySection() {
  const containerRef = useRef<HTMLElement>(null)
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const badgeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Scroll-based masked reveal animation (The "GenZ" circle expansion)
      gsap.fromTo(containerRef.current,
        { clipPath: 'circle(0% at 50% 0%)' },
        {
          clipPath: 'circle(150% at 50% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 50%',
            scrub: 1,
          }
        }
      )

      // Animate the wavy bottom divider
      gsap.to('.wave-divider', {
        x: '-50%',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        }
      })

      // Reveal paragraphs one by one on scroll
      textRefs.current.forEach((el, index) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 50, rotateZ: index % 2 === 0 ? -2 : 2 },
          {
            opacity: 1,
            y: 0,
            rotateZ: 0,
            duration: 1,
            ease: 'back.out(1.4)',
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
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        zIndex: 5,
        clipPath: 'circle(0% at 50% 0%)' // Initial state
      }}
    >
      {/* Marquee sits at the top of the dark section so it reveals together */}
      <HangingDoodleMarquee />

      <div style={{ padding: '6rem clamp(1.5rem, 6vw, 4rem)', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        {/* Background doodles in dark mode */}
        <DoodleDecoration type="star" style={{ width: '80px', height: '80px', position: 'absolute', top: '10%', left: '10%', color: 'var(--accent)' }} />
        <DoodleDecoration type="burst" style={{ width: '100px', height: '100px', position: 'absolute', bottom: '20%', left: '-5%', color: 'var(--accent-alt)' }} />

        <div style={{ maxWidth: '800px', position: 'relative', width: '100%' }}>
          
          {/* Bold Maximalist Header */}
          <h2 
            style={{ 
              fontFamily: 'var(--display-font)',
              fontSize: 'clamp(5rem, 12vw, 9rem)', 
              color: 'var(--accent)',
              lineHeight: 1,
              marginBottom: '4rem',
              textTransform: 'uppercase',
              position: 'relative',
              display: 'inline-block',
              textShadow: '4px 4px 0px var(--accent-alt)'
            }}
          >
            WHO AM I?
          {/* A doodle underline that draws itself on scroll */}
          <DoodleDecoration 
            type="underline" 
            style={{ 
              width: '110%', 
              height: '30px',
              bottom: '-20px', 
              left: '-5%', 
              color: 'var(--accent-alt)' 
            }} 
          />
        </h2>

        {/* Marker Text Paragraphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <p 
            ref={el => { textRefs.current[0] = el }}
            className="doodle-font"
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              lineHeight: 1.4,
              color: '#fff'
            }}
          >
            I am a builder living at the intersection of <span style={{ color: 'var(--accent)' }}>logic and art</span>. After spending years architecting robust backend systems, I discovered the joy of bringing interfaces to life through creative coding.
          </p>
          <p 
            ref={el => { textRefs.current[1] = el }}
            className="doodle-font"
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              lineHeight: 1.4,
              color: '#fff'
            }}
          >
            It's not just about writing code; it's a methodology. Finding the exact middle ground between performance and aesthetics, between <span style={{ color: 'var(--accent-alt)' }}>rigid engineering</span> and <span style={{ color: 'var(--accent)' }}>chaotic creativity</span>.
          </p>
          <p 
            ref={el => { textRefs.current[2] = el }}
            className="doodle-font"
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              lineHeight: 1.4,
              color: '#fff'
            }}
          >
            Code is my canvas, and every product I ship is an expression of pushing boundaries—without ever compromising on the user experience.
          </p>
        </div>

      </div>
      </div>

      {/* Spinning Circular Badge */}
      <div 
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: 'clamp(1rem, 5vw, 4rem)',
          width: '140px',
          height: '140px',
        }}
      >
        <div ref={badgeRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
          {/* Circular Text (SVG path text) */}
          <svg viewBox="0 0 100 100" width="140" height="140">
            <defs>
              <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
            </defs>
            {/* White background circle for the badge */}
            <circle cx="50" cy="50" r="48" fill="#fff" stroke="#000" strokeWidth="2" />
            {/* Yellow inner face circle */}
            <circle cx="50" cy="50" r="25" fill="var(--accent)" stroke="#000" strokeWidth="2" />
            
            {/* Smiley face inside */}
            <g stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M 40,42 L 44,46 L 40,50" /> {/* Left Eye cross */}
              <path d="M 56,42 L 60,46 L 56,50" /> {/* Right Eye cross */}
              <path d="M 38,58 Q 50,68 62,58" /> {/* Smile */}
            </g>

            {/* Circular text wrapping around */}
            <text fill="#000" fontSize="12" fontWeight="bold" fontFamily="var(--display-font)" letterSpacing="2">
              <textPath href="#circlePath" startOffset="0%">
                RULE BREAKER * RULE BREAKER * 
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Animated Wavy Bottom Divider */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: '-1px', 
          left: 0, 
          width: '200%', 
          height: 'clamp(60px, 8vw, 120px)', 
          zIndex: 10,
          pointerEvents: 'none'
        }}
      >
        <svg 
          className="wave-divider" 
          viewBox="0 0 2000 100" 
          preserveAspectRatio="none" 
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          {/* 
            Path creates a perfect sine wave.
            0->500 is one cycle. 1000 is two cycles.
            By translating -50% (1000 units), it loops seamlessly!
          */}
          <path 
            d="M 0,50 Q 125,100 250,50 T 500,50 T 750,50 T 1000,50 T 1250,50 T 1500,50 T 1750,50 T 2000,50 L 2000,105 L 0,105 Z" 
            fill="var(--bg)" 
          />
        </svg>
      </div>
    </section>
  )
}
