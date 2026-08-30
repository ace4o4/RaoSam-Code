'use client'

import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/hooks/useGsap'
import { useScrollReveal } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'

export function About() {
  const ref = useRef<HTMLElement>(null)
  
  // Comic book style elastic pop-in reveal
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const elements = el.querySelectorAll('.story-reveal')
    
    elements.forEach((elem, index) => {
      // Randomize initial rotation for a chaotic pop
      const rot = (index % 2 === 0 ? 1 : -1) * (Math.random() * 5 + 5)
      
      gsap.fromTo(elem, 
        { opacity: 0, scale: 0.5, rotation: rot },
        { 
          opacity: 1, 
          scale: 1, 
          rotation: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          }
        }
      )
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
        zIndex: 2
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
          className="comic-panel halftone-yellow story-reveal" 
          style={{ 
            gridColumn: 'span 4', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center', 
            alignItems: 'center', 
            padding: '3rem 2rem', 
            minHeight: '250px' 
          }}
        >
          <span className="comic-burst-text" style={{ transform: 'rotate(-10deg)', marginBottom: '1rem', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: 'var(--text)' }}>
            CHAPTER II
          </span>
          <h2 style={{ fontFamily: 'var(--display-font)', fontSize: 'clamp(5rem, 10vw, 8rem)', lineHeight: 0.8, color: 'var(--bg)', textShadow: '4px 4px 0px var(--border)' }}>
            02
          </h2>
        </div>

        {/* Panel 2: Main Heading */}
        <div 
          className="comic-panel story-reveal" 
          style={{ 
            gridColumn: 'span 8', 
            padding: 'clamp(1.5rem, 4vw, 4rem)', 
            display: 'flex', 
            alignItems: 'center', 
            background: 'var(--accent-alt)' 
          }}
        >
          <div className="speech-bubble" style={{ width: '100%', fontSize: 'clamp(1.2rem, 2.5vw, 2rem)' }}>
            I engineer systems that operate in the <span style={{ color: 'var(--accent-alt)' }}>shadows</span>, and interfaces that shine in the <span style={{ color: 'var(--accent)', position: 'relative' }}>light<DoodleDecoration type="underline" style={{ width: '100%', left: 0, bottom: '-10px', color: 'var(--border)' }} /></span>.
          </div>
        </div>

        {/* Panel 3: Bio Paragraphs */}
        <div 
          className="comic-panel halftone-red story-reveal" 
          style={{ 
            gridColumn: 'span 7', 
            padding: 'clamp(1.5rem, 4vw, 3rem)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '2rem',
            position: 'relative'
          }}
        >
          <span className="comic-burst-text" style={{ position: 'absolute', right: '-10px', top: '-20px', zIndex: 10, fontSize: 'clamp(3rem, 5vw, 4rem)', color: 'var(--accent)' }}>
            BAM!
          </span>
          
          <div className="speech-bubble" style={{ transform: 'rotate(1deg)', fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}>
            My journey started with a fascination for how things work under the hood. Today, I architect full-stack solutions where complex logic meets minimal, uncompromised design.
          </div>
          
          <div className="speech-bubble" style={{ transform: 'rotate(-1deg)', fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}>
            Code is my medium. Whether I'm competing in hackathons, contributing to open-source, or building products from scratch, I believe that the best software feels inevitable.
          </div>
        </div>

        {/* Panel 4, 5, 6: Stats Sub-grid */}
        <div 
          style={{ 
            gridColumn: 'span 5', 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gridTemplateRows: '1fr 1fr', 
            gap: 'clamp(1rem, 2vw, 2rem)' 
          }}
        >
          {/* Stat 1 */}
          <div className="comic-panel halftone-yellow story-reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1.5rem', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--display-font)', fontSize: 'clamp(3rem, 5vw, 4rem)', lineHeight: 1, textShadow: '2px 2px 0px var(--bg)' }}>20+</p>
            <p style={{ fontFamily: 'var(--font-inter)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem' }}>Projects Shipped</p>
          </div>
          
          {/* Stat 2 */}
          <div className="comic-panel story-reveal" style={{ background: 'var(--accent)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1.5rem', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--display-font)', fontSize: 'clamp(3rem, 5vw, 4rem)', lineHeight: 1 }}>05+</p>
            <p style={{ fontFamily: 'var(--font-inter)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem' }}>Hackathon Wins</p>
          </div>
          
          {/* Stat 3 */}
          <div className="comic-panel story-reveal" style={{ gridColumn: 'span 2', background: 'var(--bg)', display: 'flex', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', padding: '2rem' }}>
             <span className="comic-burst-text" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', transform: 'rotate(-5deg)' }}>POW!</span>
             <div style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'var(--display-font)', fontSize: 'clamp(3rem, 5vw, 4rem)', lineHeight: 1 }}>03+</p>
                <p style={{ fontFamily: 'var(--font-inter)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem' }}>Years Architecting</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
