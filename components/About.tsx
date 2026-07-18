'use client'

import { useEffect, useRef } from 'react'

export function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((r) => r.classList.add('visible'))
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: 'clamp(3rem, 6vw, 8rem)',
          alignItems: 'start',
        }}
      >
        {/* Left — section marker */}
        <div className="reveal stagger">
          <p className="section-label" style={{ marginBottom: '1.5rem' }}>
            01 / About
          </p>
          <div
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(6rem, 14vw, 12rem)',
              fontWeight: 700,
              lineHeight: 0.85,
              color: 'var(--accent)',
              opacity: 0.12,
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            01
          </div>
        </div>

        {/* Right — content */}
        <div className="reveal stagger" style={{ paddingTop: '3rem' }}>
          <h2
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: '1.75rem',
              color: 'var(--text)',
            }}
          >
            I build things that{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>feel alive</em>.
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
              color: 'var(--text-muted)',
              lineHeight: 1.9,
              marginBottom: '1.5rem',
              maxWidth: '620px',
            }}
          >
            I&apos;m Satyam Yadav — a full-stack developer based in India with a passion for
            building web experiences that sit at the intersection of engineering precision and
            creative expression. I work across the entire stack, from WebGL shaders and
            pixel-perfect UI to distributed APIs and cloud infrastructure.
          </p>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
              color: 'var(--text-muted)',
              lineHeight: 1.9,
              maxWidth: '620px',
            }}
          >
            When I&apos;m not shipping products, I&apos;m contributing to open source, competing
            in hackathons, or reverse-engineering things that interest me. I believe great
            software should be both functionally robust and visually extraordinary.
          </p>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              gap: '3rem',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border)',
              flexWrap: 'wrap',
            }}
          >
            {[
              { num: '20+', label: 'Projects shipped' },
              { num: '5+', label: 'Hackathons' },
              { num: '3+', label: 'Years building' },
            ].map(({ num, label }) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: 'var(--font-playfair)',
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--text)',
                    lineHeight: 1,
                  }}
                >
                  {num}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginTop: '0.4rem',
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
