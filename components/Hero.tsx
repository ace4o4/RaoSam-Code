'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/hooks/useGsap'
import { IconGithub, IconLinkedin, IconTwitter } from './icons'
import { Magnetic } from './Magnetic'
import { DoodleDecoration } from './DoodleDecoration'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Entrance stagger with blur reveal
      gsap.set('.hero-reveal', { opacity: 0, y: 30, filter: 'blur(10px)' })
      
      tl.to('.hero-reveal', {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.2,
        stagger: 0.15,
        ease: 'back.out(1.4)'
      })

      // Parallax scroll-away: hero content fades/moves up as you scroll
      gsap.to('.hero-content', {
        y: -100,
        opacity: 0,
        filter: 'blur(5px)',
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '0 1.5rem',
        textAlign: 'center',
      }}
    >
      <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p
          className="hero-reveal section-label doodle-font"
          style={{ marginBottom: '2rem', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}
        >
          Chapter I — The Beginning
        </p>

        <h1
          className="hero-reveal story-text"
          style={{
            marginBottom: '1.5rem',
            maxWidth: '1000px',
            color: 'var(--text)',
            position: 'relative'
          }}
        >
          Crafting <span style={{ color: 'var(--text-muted)' }}>experiences</span><br />
          that tell a <span style={{ fontStyle: 'italic', position: 'relative' }}>
            story
            <DoodleDecoration type="underline" style={{ width: '80px', left: '-5px', bottom: '-20px' }} />
          </span>.
        </h1>

        <p
          className="hero-reveal"
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
            color: 'var(--text-muted)',
            maxWidth: '600px',
            margin: '0 auto 3rem',
            lineHeight: 1.6,
          }}
        >
          I'm Satyam Yadav. An engineer and designer building minimal, high-performance digital spaces.
        </p>

        <div className="hero-reveal" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Magnetic>
            <a
              href="#about"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '1rem 2.5rem', background: 'var(--text)',
                color: 'var(--bg)', borderRadius: '100px', textDecoration: 'none',
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500,
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s', cursor: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#e0e0e0'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--text)'
              }}
            >
              Read On
            </a>
          </Magnetic>
        </div>
        
        {/* Replaced static arrow with auto-drawing doodle */}
        <DoodleDecoration type="arrow" className="hero-reveal" style={{ width: '60px', height: '60px', marginTop: '1rem', position: 'relative' }} />
      </div>

      {/* Social links */}
      <div
        className="hero-socials"
        style={{
          position: 'absolute', bottom: '2rem', left: '2rem',
          display: 'flex', gap: '1rem',
        }}
      >
        {[
          { icon: <IconTwitter size={18} />, href: 'https://twitter.com/RaoSamCode', label: 'Twitter' },
          { icon: <IconGithub size={18} />, href: 'https://github.com/RaoSam-Code', label: 'GitHub' },
          { icon: <IconLinkedin size={18} />, href: 'https://linkedin.com/in/satyamyadav08', label: 'LinkedIn' },
        ].map(({ icon, href, label }) => (
          <Magnetic key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'all 0.4s ease',
                cursor: 'none',
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.color = 'var(--bg)'
                e.currentTarget.style.background = 'var(--text)'
                e.currentTarget.style.borderColor = 'var(--text)'
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.color = 'var(--text-muted)'
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'var(--border)'
              }}
            >
              {icon}
            </a>
          </Magnetic>
        ))}
      </div>

      {/* Scroll hint */}
      <div
        className="hero-scroll-hint"
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
        }}
      >
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--text-muted), transparent)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.25em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
          Begin
        </span>
      </div>
    </section>
  )
}
