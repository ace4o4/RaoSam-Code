'use client'

import { useEffect, useRef } from 'react'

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
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const line = lineRef.current
    if (!el || !line) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((r) => r.classList.add('visible'))
          line.classList.add('drawn')
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <div className="reveal" style={{ marginBottom: '4rem' }}>
        <p className="section-label" style={{ marginBottom: '0.75rem' }}>
          04 / Experience
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            color: 'var(--text)',
          }}
        >
          Where I&apos;ve been
        </h2>
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
        {/* Animated vertical line */}
        <div
          ref={lineRef}
          className="timeline-line"
          style={{ height: '100%' }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
          {EXPERIENCES.map(({ year, role, company, desc }, i) => (
            <div
              key={year + role}
              className="reveal"
              style={{
                transitionDelay: `${i * 120}ms`,
                display: 'grid',
                gridTemplateColumns: '5rem 1fr',
                gap: '2rem',
                alignItems: 'start',
              }}
            >
              {/* Year */}
              <div style={{ position: 'relative' }}>
                {/* Dot on line */}
                <span
                  style={{
                    position: 'absolute',
                    left: '-2.75rem',
                    top: '0.35rem',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    boxShadow: '0 0 12px var(--accent)',
                  }}
                />
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em',
                    color: 'var(--accent)',
                  }}
                >
                  {year}
                </p>
              </div>

              {/* Content */}
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-playfair)',
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    color: 'var(--text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {role}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em',
                    color: 'var(--accent)',
                    opacity: 0.8,
                    marginBottom: '0.85rem',
                    textTransform: 'uppercase',
                  }}
                >
                  {company}
                </p>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: 1.75,
                    maxWidth: '560px',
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
