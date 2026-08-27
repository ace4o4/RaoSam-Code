'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: scrolled ? '1rem' : '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
          width: 'auto',
          maxWidth: 'calc(100% - 2rem)',
        }}
      >
        <nav
          className="glass-3d"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            borderRadius: '100px',
            padding: '0.4rem 0.4rem 0.4rem 1.5rem',
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: 'var(--font-parisian)',
              fontSize: '1.25rem',
              fontWeight: 'normal',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--text)',
              textDecoration: 'none',
              whiteSpace: 'nowrap'
            }}
          >
            Satyam Yadav
          </Link>
          
          <div className="nav-divider" style={{ width: '1px', height: '1.2rem', background: 'rgba(253,240,244,0.1)' }} />

          <ul className="nav-links" style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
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

          <div className="nav-divider" style={{ width: '1px', height: '1.2rem', background: 'rgba(253,240,244,0.1)' }} />

          <div className="nav-actions" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                style={{
                  background: 'none', border: 'none', cursor: 'none',
                  color: 'var(--text-muted)', fontSize: '1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '0.5rem', transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            )}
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

          {/* Hamburger — visible only on mobile via CSS */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              display: 'none', /* shown via CSS on mobile */
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              background: 'transparent',
              border: '1px solid rgba(253,240,244,0.15)',
              borderRadius: '50%',
              cursor: 'pointer',
              padding: 0,
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="3" y1="3" x2="13" y2="13" />
                  <line x1="13" y1="3" x2="3" y2="13" />
                </>
              ) : (
                <>
                  <line x1="2" y1="4" x2="14" y2="4" />
                  <line x1="2" y1="8" x2="14" y2="8" />
                  <line x1="2" y1="12" x2="14" y2="12" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="mobile-menu-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99,
            background: 'rgba(8, 4, 6, 0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
          }}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-parisian)',
                fontSize: '2rem',
                fontWeight: 'normal',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--text)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
            >
              {label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <a
              href="/resume.pdf"
              download
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                letterSpacing: '0.05em', color: 'var(--text-muted)',
                textDecoration: 'none', padding: '0.6rem 1.25rem',
                border: '1px solid rgba(253,240,244,0.2)', borderRadius: '100px',
              }}
            >
              <IconDownload size={14} /> CV
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                letterSpacing: '0.05em', color: '#08040a',
                textDecoration: 'none', padding: '0.6rem 1.5rem',
                background: 'var(--accent)', borderRadius: '100px',
              }}
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </>
  )
}
