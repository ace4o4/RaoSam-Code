'use client'

import { IconGithub, IconLinkedin, IconTwitter } from './icons'


export function Hero() {
  return (
    <section
      id="hero"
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
      <p
        className="section-label"
        style={{ marginBottom: '1.75rem', letterSpacing: '0.3em' }}
      >
        Full-Stack Developer · Creative Engineer · India
      </p>

      <h1
        style={{
          fontFamily: 'var(--font-playfair)',
          fontSize: 'clamp(3.5rem, 10vw, 8rem)',
          fontWeight: 700,
          lineHeight: 1.0,
          color: '#fdf0f4',
          marginBottom: '2rem',
          maxWidth: '900px',
        }}
      >
        Building{' '}
        <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>
          the Future
        </em>
        .
      </h1>

      <p
        style={{
          fontFamily: 'var(--font-inter)',
          fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
          color: 'rgba(253,240,244,0.6)',
          maxWidth: '540px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}
      >
        I craft high-performance web experiences — from 3D interfaces to
        distributed backend systems.
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a
          href="#contact"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 2rem', background: 'var(--accent)',
            color: '#08040a', borderRadius: '100px', textDecoration: 'none',
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
            letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600,
            transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 8px 30px hsla(338,75%,68%,0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Hire Me →
        </a>
        <a
          href="/resume.pdf"
          download
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 2rem', border: '1px solid rgba(253,240,244,0.25)',
            color: '#fdf0f4', borderRadius: '100px', textDecoration: 'none',
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
            letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'border-color 0.2s', cursor: 'none',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)' }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(253,240,244,0.25)' }}
        >
          View CV
        </a>
      </div>

      {/* Social links */}
      <div
        style={{
          position: 'absolute', bottom: '2rem', left: '2rem',
          display: 'flex', gap: '1rem',
        }}
      >
        {[
          { icon: <IconTwitter size={20} />, href: 'https://twitter.com/RaoSamCode', label: 'Twitter' },
          { icon: <IconGithub size={20} />, href: 'https://github.com/RaoSam-Code', label: 'GitHub' },
          { icon: <IconLinkedin size={20} />, href: 'https://linkedin.com/in/satyamyadav08', label: 'LinkedIn' },
        ].map(({ icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: '1px solid rgba(253,240,244,0.15)',
              color: 'rgba(253,240,244,0.6)',
              textDecoration: 'none',
              transition: 'all 0.25s',
              cursor: 'none',
            }}
            onMouseEnter={(e) => { 
              e.currentTarget.style.color = 'var(--accent)'
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => { 
              e.currentTarget.style.color = 'rgba(253,240,244,0.6)'
              e.currentTarget.style.borderColor = 'rgba(253,240,244,0.15)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {icon}
          </a>
        ))}
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: 'absolute', bottom: '2.25rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        }}
      >
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, rgba(253,180,200,0.5), transparent)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(253,240,244,0.3)', textTransform: 'uppercase' }}>
          Scroll
        </span>
      </div>
    </section>
  )
}
