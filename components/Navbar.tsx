'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { IconDownload } from './icons'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: scrolled ? '1rem' : '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          background: 'rgba(8, 4, 6, 0.65)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(253,240,244,0.1)',
          borderRadius: '100px',
          padding: '0.4rem 0.4rem 0.4rem 1.5rem',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--text)',
            textDecoration: 'none',
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap'
          }}
        >
          Satyam Yadav
        </Link>
        
        <div style={{ width: '1px', height: '1.2rem', background: 'rgba(253,240,244,0.1)' }} />

        <ul style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.05em',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  cursor: 'none',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--text)')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--text-muted)')}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ width: '1px', height: '1.2rem', background: 'rgba(253,240,244,0.1)' }} />

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <a
            href="/resume.pdf"
            download
            style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
              letterSpacing: '0.05em', color: 'var(--text-muted)',
              textDecoration: 'none', padding: '0.5rem 1rem',
              border: '1px solid rgba(253,240,244,0.15)', borderRadius: '100px',
              transition: 'all 0.2s', cursor: 'none', whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(253,240,244,0.4)'; e.currentTarget.style.color = 'var(--text)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(253,240,244,0.15)'; e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            <IconDownload size={14} /> CV
          </a>
          <a
            href="#contact"
            style={{
              display: 'flex', alignItems: 'center',
              fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
              letterSpacing: '0.05em', color: 'var(--text)',
              textDecoration: 'none', padding: '0.5rem 1.25rem',
              border: '1px solid rgba(253,240,244,0.15)',
              borderRadius: '100px', transition: 'all 0.2s', cursor: 'none',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => { 
              e.currentTarget.style.background = 'rgba(253,240,244,0.1)'
              e.currentTarget.style.borderColor = 'rgba(253,240,244,0.3)'
            }}
            onMouseLeave={(e) => { 
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(253,240,244,0.15)'
            }}
          >
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  )
}
