'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/hooks/useGsap'
import { useScrollReveal } from '@/hooks/useGsap'
import { DoodleDecoration } from './DoodleDecoration'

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
          ease: 'back.out(1.4)',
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
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
        <DoodleDecoration type="burst" style={{ width: '80px', height: '80px', position: 'absolute', top: '-10%', right: '10%', color: 'var(--accent-alt)' }} />
        
        <p className="section-label reveal doodle-font" style={{ marginBottom: '1.5rem', fontSize: '1.5rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}>
          06 / Contact
        </p>

        <h2
          className="contact-heading reveal"
          style={{
            fontFamily: 'var(--display-font)',
            fontSize: 'clamp(3.5rem, 9vw, 7rem)',
            fontWeight: 'normal',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            lineHeight: 1,
            color: 'var(--text)',
            marginBottom: '2rem',
            position: 'relative'
          }}
        >
          Let&apos;s build something{' '}
          <span style={{ color: 'var(--accent-alt)', position: 'relative', display: 'inline-block' }}>
            great
            <DoodleDecoration type="underline" style={{ width: '100%', height: '30px', left: 0, bottom: '-15px', color: 'var(--accent-alt)' }} />
          </span>.
        </h2>

        <p
          className="reveal doodle-font"
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.8rem',
            lineHeight: 1.4,
            maxWidth: '500px',
            margin: '0 auto 4rem',
          }}
        >
          I&apos;m open to full-time roles, freelance projects, and interesting collaborations.
          Drop me a line and let&apos;s talk.
        </p>

        {/* Email CTA */}
        <div className="reveal" style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block', padding: '1rem 2rem' }}>
            <DoodleDecoration type="circle" style={{ width: '120%', height: '140%', position: 'absolute', top: '-20%', left: '-10%', color: 'var(--accent)', zIndex: -1 }} />
            <a
              href="mailto:hello@luxelaps.xyz"
              className="doodle-font"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 'bold',
                letterSpacing: '0.02em',
                color: 'var(--text)',
                textDecoration: 'none',
                transition: 'color 0.2s, transform 0.2s',
                cursor: 'none',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.color = 'var(--bg)'
                e.currentTarget.style.transform = 'scale(1.1) rotate(-3deg)'
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.color = 'var(--text)'
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
              }}
            >
              hello@luxelaps.xyz
            </a>
          </div>
        </div>

        {/* Socials */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
          }}
        >
          {SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="doodle-font"
              style={{
                fontSize: '1.5rem',
                color: 'var(--text)',
                textDecoration: 'none',
                transition: 'all 0.2s',
                cursor: 'none',
                padding: '0.2rem 0.5rem',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.color = 'var(--bg)'
                e.currentTarget.style.background = 'var(--text)'
                e.currentTarget.style.borderColor = 'var(--text)'
                e.currentTarget.style.borderRadius = '255px 15px 225px 15px/15px 225px 15px 255px'
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.color = 'var(--text)'
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'transparent'
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
