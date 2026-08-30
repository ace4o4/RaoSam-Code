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
        overflow: 'hidden',
      }}
    >
      <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 10 }}>
        
        {/* Floating background doodles for chaotic vibe */}
        <DoodleDecoration type="eye" className="hero-reveal" style={{ width: '80px', height: '80px', position: 'absolute', top: '-10%', left: '-20%', transform: 'rotate(-15deg)' }} />
        <DoodleDecoration type="burst" className="hero-reveal" style={{ width: '100px', height: '100px', position: 'absolute', top: '10%', right: '-25%', color: 'var(--accent)' }} />
        <DoodleDecoration type="smiley" className="hero-reveal" style={{ width: '100px', height: '100px', position: 'absolute', top: '30%', left: '-30%', color: 'var(--text)' }} />
        <DoodleDecoration type="cool-cat" className="hero-reveal" style={{ width: '150px', height: '150px', position: 'absolute', bottom: '-20%', right: '-35%', color: 'var(--text)', transform: 'rotate(10deg)' }} />
        <DoodleDecoration type="sparkle" className="hero-reveal" style={{ width: '60px', height: '60px', position: 'absolute', top: '-15%', right: '15%', color: 'var(--accent-alt)' }} />
        
        <p
          className="hero-reveal section-label doodle-font"
          style={{ marginBottom: '2rem', fontSize: '1.5rem', letterSpacing: '0.05em', textTransform: 'none', color: 'var(--accent-alt)', fontWeight: 'bold' }}
        >
          Hey! Welcome to the mind of
        </p>

        <h1
          className="hero-reveal"
          style={{
            marginBottom: '1rem',
            maxWidth: '1200px',
            color: 'var(--text)',
            position: 'relative',
            fontFamily: 'var(--display-font)',
            fontSize: 'clamp(4rem, 12vw, 10rem)',
            lineHeight: 0.9,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
          }}
        >
          SATYAM <br/>
          <span style={{ color: 'var(--accent)', position: 'relative', display: 'inline-block' }}>
            YADAV
            <DoodleDecoration type="underline" style={{ width: '110%', height: '40px', position: 'absolute', bottom: '-15px', left: '-5%', zIndex: -1, color: 'var(--text)' }} />
          </span>
        </h1>

        <p
          className="hero-reveal doodle-font"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            color: 'var(--text-muted)',
            maxWidth: '800px',
            margin: '1rem auto 3rem',
            lineHeight: 1.2,
          }}
        >
          Developer & Designer creating bold, <span style={{ color: 'var(--text)' }}>rule-breaking</span> digital experiences.
        </p>

        <div className="hero-reveal" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Magnetic>
            <a
              href="#about"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '1.25rem 3rem', background: 'var(--text)',
                color: 'var(--bg)', borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px', textDecoration: 'none',
                fontFamily: 'var(--display-font)', fontSize: '1.5rem',
                letterSpacing: '0.05em', textTransform: 'uppercase',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s', cursor: 'none',
                border: '3px solid var(--text)',
                boxShadow: '6px 6px 0px var(--accent)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '10px 10px 0px var(--accent-alt)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '6px 6px 0px var(--accent)'
              }}
            >
              Read On
            </a>
          </Magnetic>
        </div>
        
        {/* Arrow doodle pointing to social */}
        <DoodleDecoration type="arrow" className="hero-reveal" style={{ width: '80px', height: '80px', marginTop: '2rem', position: 'relative', transform: 'rotate(90deg)' }} />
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
