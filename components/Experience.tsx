'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/hooks/useGsap'

const EXPERIENCES = [
  {
    year: '2025',
    role: 'Full-Stack Engineer',
    company: 'Freelance / Independent',
    desc: 'Built and shipped LuxeLaps — a social platform for car enthusiasts — from zero to production. Architected the full stack: React frontend, Node.js API, PostgreSQL database, and AWS deployment.',
  },
  {
    year: '2024',
    role: 'Frontend Developer (Intern)',
    company: 'Startup — Stealth Mode',
    desc: 'Led the redesign of a B2B SaaS dashboard serving 2,000+ users. Introduced component-driven architecture with React + TypeScript and cut bundle size by 40%.',
  },
  {
    year: '2023',
    role: 'Open Source Contributor',
    company: 'Various Projects',
    desc: 'Contributed to open-source React libraries and developer tools. Merged PRs into projects with 10k+ GitHub stars. Focused on accessibility and performance improvements.',
  },
]

export function Experience() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Timeline line draws as you scroll through section
      const line = el.querySelector('.timeline-line')
      if (line) {
        gsap.fromTo(line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 1,
            },
          }
        )
      }

      // Timeline items slide in with stagger and blur
      const items = el.querySelectorAll('.story-reveal')
      items.forEach((item) => {
        gsap.fromTo(item, 
          { opacity: 0, y: 40, filter: 'blur(10px)' },
          { 
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 85%' }
          }
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: 'clamp(8rem, 15vw, 12rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
    >
      {/* Header */}
      <div className="story-reveal" style={{ marginBottom: '5rem' }}>
        <p className="section-label doodle-font" style={{ marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}>
          Chapter V
        </p>
        <h2
          className="story-text"
          style={{
            color: 'var(--text)',
          }}
        >
          The <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>Journey</span>
        </h2>
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: '3rem' }}>
        {/* Animated vertical line */}
        <div
          className="timeline-line"
          style={{ 
            position: 'absolute',
            left: '0',
            top: '0',
            width: '1px',
            height: '100%',
            background: 'var(--text)',
            opacity: 0.15,
            transformOrigin: 'top center'
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {EXPERIENCES.map(({ year, role, company, desc }, i) => (
            <div
              key={year + role}
              className="story-reveal timeline-item"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1rem',
                alignItems: 'start',
                position: 'relative'
              }}
            >
              {/* Dot on line */}
              <span
                style={{
                  position: 'absolute',
                  left: '-3.25rem',
                  top: '0.4rem',
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: 'var(--bg)',
                  border: '1px solid var(--text)',
                }}
              />
              
              <div className="doodle-border" style={{ padding: '1.5rem 2rem', marginLeft: '1rem', width: '100%' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    color: 'var(--text-muted)',
                    marginBottom: '1rem',
                  }}
                >
                  {year}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '1.5rem',
                    fontWeight: 300,
                    letterSpacing: '-0.02em',
                    color: 'var(--text)',
                    marginBottom: '0.35rem',
                  }}
                >
                  {role}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    color: 'var(--text-muted)',
                    marginBottom: '1.25rem',
                    textTransform: 'uppercase',
                  }}
                >
                  {company}
                </p>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    maxWidth: '600px',
                  }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
