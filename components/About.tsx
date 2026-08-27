'use client'

import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/hooks/useGsap'
import { useScrollReveal } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'

export function About() {
  const ref = useRef<HTMLElement>(null)
  
  // Custom scroll reveal for blur effect
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const elements = el.querySelectorAll('.story-reveal')
    
    elements.forEach((elem) => {
      gsap.fromTo(elem, 
        { opacity: 0, y: 40, filter: 'blur(10px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          }
        }
      )
    })
  }, [])

  // Parallax the big "01" number
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const bigNum = el.querySelector('.about-big-number')
    if (!bigNum) return

    const ctx = gsap.context(() => {
      gsap.to(bigNum, {
        y: -100,
        opacity: 0,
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
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(8rem, 15vw, 12rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div
        className="about-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: 'clamp(3rem, 6vw, 8rem)',
          alignItems: 'start',
          width: '100%'
        }}
      >
        {/* Left — section marker */}
        <div>
          <p className="section-label story-reveal doodle-font" style={{ marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}>
            Chapter II
          </p>
          <div
            className="about-big-number doodle-font"
            style={{
              fontSize: 'clamp(8rem, 18vw, 16rem)',
              fontWeight: 200,
              lineHeight: 0.8,
              color: 'var(--text)',
              opacity: 0.05,
              pointerEvents: 'none',
              userSelect: 'none',
              letterSpacing: '-0.05em'
            }}
          >
            02
          </div>
          <DoodleDecoration type="arrow" className="story-reveal" style={{ width: '120px', height: '40px', marginTop: '-4rem', marginLeft: '2rem' }} />
        </div>

        {/* Right — content */}
        <div style={{ paddingTop: '1rem' }}>
          <h2
            className="story-reveal story-text"
            style={{
              marginBottom: '2.5rem',
              color: 'var(--text)',
            }}
          >
            I engineer systems that operate in the <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>shadows</span>, and interfaces that shine in the <span style={{ color: 'var(--text-muted)', position: 'relative' }}>light
              <DoodleDecoration type="underline" style={{ width: '100%', left: 0, bottom: '-15px' }} />
            </span>.
          </h2>
          <div className="story-reveal">
            <p
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                color: 'var(--text-muted)',
                lineHeight: 1.9,
                marginBottom: '1.5rem',
                maxWidth: '620px',
              }}
            >
              My journey started with a fascination for how things work under the hood. Today, I architect full-stack solutions where complex logic meets minimal, uncompromised design. From crafting bespoke WebGL environments to designing resilient backend infrastructures.
            </p>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                color: 'var(--text-muted)',
                lineHeight: 1.9,
                maxWidth: '620px',
              }}
            >
              Code is my medium. Whether I'm competing in hackathons, contributing to open-source, or building products from scratch, I believe that the best software feels inevitable—doing exactly what it should, elegantly and efficiently.
            </p>
            <DoodleDecoration type="cloud" style={{ width: '100px', height: '60px', opacity: 0.3, right: '-40px', top: '100px' }} />
          </div>

          {/* Stats Bento Grid */}
          <div
            className="about-stats"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.5rem',
              marginTop: '4rem',
              paddingTop: '2.5rem',
            }}
          >
            {[
              { num: '20+', label: 'Projects Shipped', rot: 'rotate-1' },
              { num: '05+', label: 'Hackathon Wins', rot: 'rotate-2' },
              { num: '03+', label: 'Years Architecting', rot: 'rotate-3' },
            ].map(({ num, label, rot }) => (
              <div key={label} className={`story-reveal doodle-border ${rot}`} style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
                <div className="masking-tape" style={{ top: '-12px', width: '60px' }}></div>
                <p
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '2.5rem',
                    fontWeight: 400,
                    color: 'var(--text)',
                    lineHeight: 1,
                    letterSpacing: '-0.04em',
                    marginBottom: '0.8rem'
                  }}
                >
                  {num}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--doodle-font)',
                    fontSize: '1.1rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
