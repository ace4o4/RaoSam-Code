'use client'

import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/hooks/useGsap'
import { useScrollReveal } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'

export function About() {
  const ref = useRef<HTMLElement>(null)
  
  // Smooth, premium slide-up reveal
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const elements = el.querySelectorAll('.story-reveal')
    
    elements.forEach((elem) => {
      gsap.fromTo(elem, 
        { opacity: 0, y: 60 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          }
        }
      )
    })
  }, [])

  // Continuous Lottie-style float & spin animations for doodles
  useEffect(() => {
    const el = ref.current
    if (!el) return
    
    const floaters = el.querySelectorAll('.animate-float')
    floaters.forEach((floater, i) => {
      gsap.to(floater, {
        y: -15,
        rotation: i % 2 === 0 ? 5 : -5,
        duration: 2.5 + Math.random(),
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      })
    })

    const spinners = el.querySelectorAll('.animate-spin')
    spinners.forEach((spinner) => {
      gsap.to(spinner, {
        rotation: 360,
        duration: 12 + Math.random() * 5,
        ease: 'none',
        repeat: -1
      })
    })
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 2,
        backdropFilter: 'blur(2px)'
      }}
    >
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 'clamp(1rem, 2vw, 2rem)',
          width: '100%'
        }}
      >
        {/* Panel 1: Chapter Marker */}
        <div 
          className="premium-panel dark-panel story-reveal" 
          style={{ 
            gridColumn: 'span 4', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between',
            padding: '3rem', 
            minHeight: '350px' 
          }}
        >
          <span style={{ fontFamily: 'var(--font-inter)', fontWeight: 300, fontSize: '1rem', letterSpacing: '0.1em', opacity: 0.7 }}>
            CHAPTER II
          </span>
          <div style={{ position: 'relative' }}>
            <h2 className="premium-display-text animate-float" style={{ fontSize: 'clamp(6rem, 12vw, 10rem)', color: 'var(--bg)', display: 'inline-block' }}>
              02
            </h2>
            <DoodleDecoration type="arrow" className="animate-float" style={{ width: '80px', height: '40px', position: 'absolute', right: '-20px', top: '10px', color: 'var(--accent)' }} />
          </div>
        </div>

        {/* Panel 2: Main Heading */}
        <div 
          className="premium-panel story-reveal" 
          style={{ 
            gridColumn: 'span 8', 
            padding: 'clamp(3rem, 6vw, 5rem)', 
            display: 'flex', 
            alignItems: 'center'
          }}
        >
          <div style={{ width: '100%', fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontFamily: 'var(--display-font)', lineHeight: 1.1, textTransform: 'uppercase' }}>
            I engineer systems that operate in the <span style={{ color: 'var(--text-muted)' }}>shadows</span>, and interfaces that shine in the <span style={{ color: 'var(--accent)', position: 'relative' }}>light<DoodleDecoration type="underline" style={{ width: '100%', left: 0, bottom: '-5px', color: 'var(--text)' }} /></span>.
          </div>
        </div>

        {/* Panel 3: Bio Paragraphs */}
        <div 
          className="premium-panel story-reveal" 
          style={{ 
            gridColumn: 'span 6', 
            padding: 'clamp(3rem, 5vw, 4rem)', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center',
            gap: '2.5rem',
            position: 'relative'
          }}
        >
          {/* A playful masking tape detail */}
          <div className="masking-tape" style={{ top: '-10px', left: '50%', transform: 'translateX(-50%) rotate(2deg)' }}></div>
          
          <DoodleDecoration type="sparkle" className="animate-spin" style={{ position: 'absolute', top: '2rem', right: '2rem', width: '30px', height: '30px', color: 'var(--accent)', opacity: 0.5 }} />

          <p style={{ fontFamily: 'var(--font-inter)', fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', lineHeight: 1.8, color: 'var(--text-muted)' }}>
            My journey started with a fascination for how things work under the hood. Today, I architect full-stack solutions where complex logic meets minimal, uncompromised design.
          </p>
          
          <p style={{ fontFamily: 'var(--font-inter)', fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', lineHeight: 1.8, color: 'var(--text-muted)' }}>
            Code is my medium. Whether I'm competing in hackathons, contributing to open-source, or building products from scratch, I believe that the best software feels inevitable.
          </p>
        </div>

        {/* Panel 4, 5, 6: Stats Sub-grid */}
        <div 
          style={{ 
            gridColumn: 'span 6', 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gridTemplateRows: '1fr 1fr', 
            gap: 'clamp(1rem, 2vw, 2rem)' 
          }}
        >
          {/* Stat 1 */}
          <div className="premium-panel story-reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem', position: 'relative' }}>
            <p className="premium-display-text" style={{ fontSize: 'clamp(4rem, 6vw, 5rem)', color: 'var(--text)' }}>20+</p>
            <p style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: '0.5rem' }}>Projects Shipped</p>
            <DoodleDecoration type="star" className="animate-spin" style={{ position: 'absolute', bottom: '1rem', right: '1rem', width: '40px', height: '40px', color: 'var(--text)', opacity: 0.1 }} />
          </div>
          
          {/* Stat 2 */}
          <div className="premium-panel story-reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem', position: 'relative' }}>
            <p className="premium-display-text" style={{ fontSize: 'clamp(4rem, 6vw, 5rem)', color: 'var(--text)' }}>05+</p>
            <p style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: '0.5rem' }}>Hackathon Wins</p>
            <DoodleDecoration type="cloud" className="animate-float" style={{ position: 'absolute', top: '1rem', right: '1rem', width: '60px', height: '40px', color: 'var(--text)', opacity: 0.1 }} />
          </div>
          
          {/* Stat 3 */}
          <div className="premium-panel story-reveal" style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', padding: '3rem', position: 'relative', overflow: 'visible' }}>
             <p style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: '1rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', maxWidth: '120px' }}>Years Architecting</p>
             <p className="premium-display-text animate-float" style={{ fontSize: 'clamp(5rem, 8vw, 7rem)', color: 'var(--text)' }}>03+</p>
             <DoodleDecoration type="burst" className="animate-spin" style={{ position: 'absolute', top: '-20px', left: '40%', width: '50px', height: '50px', color: 'var(--accent)', zIndex: 10 }} />
          </div>
        </div>
      </div>
    </section>
  )
}
