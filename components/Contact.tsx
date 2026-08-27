'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/hooks/useGsap'
import { useScrollReveal } from '@/hooks/useGsap'

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/RaoSam-Code' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/satyamyadav08' },
  { label: 'Twitter', href: 'https://twitter.com/RaoSamCode' },
]

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)

  // Scale-up entrance for heading
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const heading = el.querySelector('.contact-heading')
      if (heading) {
        gsap.from(heading, {
          scale: 0.85,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      }
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: 'clamp(6rem, 14vw, 12rem) clamp(1.5rem, 6vw, 4rem)',
        background: 'transparent',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <p className="section-label reveal" style={{ marginBottom: '1.5rem' }}>
          06 / Contact
        </p>

        <h2
          className="contact-heading reveal"
          style={{
            fontFamily: 'var(--font-parisian)',
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            fontWeight: 'normal',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            lineHeight: 1.1,
            color: 'var(--text)',
            marginBottom: '2rem',
          }}
        >
          Let&apos;s build something{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>great</em>.
        </h2>

        <p
          className="reveal"
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.05rem',
            lineHeight: 1.8,
            maxWidth: '500px',
            margin: '0 auto 3rem',
          }}
        >
          I&apos;m open to full-time roles, freelance projects, and interesting collaborations.
          Drop me a line and let&apos;s talk.
        </p>

        {/* Email CTA */}
        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <a
            href="mailto:hello@luxelaps.xyz"
            style={{
              fontFamily: 'var(--font-parisian)',
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              fontWeight: 'normal',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--text)',
              textDecoration: 'none',
              borderBottom: '2px solid var(--accent)',
              paddingBottom: '4px',
              transition: 'color 0.2s, border-color 0.2s',
              cursor: 'none',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text)' }}
          >
            hello@luxelaps.xyz
          </a>
        </div>

        {/* Socials */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
          }}
        >
          {SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                cursor: 'none',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
