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
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
            padding: '0.4rem 0.4rem 0.4rem 1.5rem',
            background: 'var(--bg)',
            border: '3px solid var(--border)',
            boxShadow: scrolled ? '6px 6px 0px var(--accent)' : '6px 6px 0px var(--border)',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: 'var(--display-font)',
              fontSize: '1.5rem',
              fontWeight: 'normal',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              color: 'var(--text)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              lineHeight: 1,
              paddingTop: '4px'
            }}
          >
            Satyam Yadav
          </Link>
          
          <div className="nav-divider" style={{ width: '2px', height: '1.5rem', background: 'var(--border)' }} />

          <ul className="nav-links" style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="doodle-font"
                  style={{
                    fontSize: '1.2rem',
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

          <div className="nav-divider" style={{ width: '2px', height: '1.5rem', background: 'var(--border)' }} />

          <div className="nav-actions" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                style={{
                  background: 'none', border: 'none', cursor: 'none',
                  color: 'var(--text)', fontSize: '1.2rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '0.5rem', transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.2) rotate(15deg)' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)' }}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            )}
            <a
              href="/resume.pdf"
              download
              className="doodle-font"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                fontSize: '1.1rem', color: 'var(--text)',
                textDecoration: 'none', padding: '0.3rem 0.8rem',
                border: '2px solid var(--border)', borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
                transition: 'all 0.2s', cursor: 'none', whiteSpace: 'nowrap',
                background: 'transparent'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
            >
              <IconDownload size={14} /> CV
            </a>
            <a
              href="#contact"
              className="doodle-font"
              style={{
                display: 'flex', alignItems: 'center',
                fontSize: '1.1rem', color: 'var(--bg)',
                textDecoration: 'none', padding: '0.3rem 1rem',
                border: '2px solid var(--border)',
                background: 'var(--text)',
                borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
                transition: 'all 0.2s', cursor: 'none',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.background = 'var(--accent)'
                e.currentTarget.style.color = 'var(--text)'
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.background = 'var(--text)'
                e.currentTarget.style.color = 'var(--bg)'
              }}
            >
              Hire Me
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              background: 'transparent',
              border: '2px solid var(--border)',
              borderRadius: '50%',
              cursor: 'pointer',
              padding: 0,
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round">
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
            background: 'var(--bg)',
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
                fontFamily: 'var(--display-font)',
                fontSize: '3rem',
                fontWeight: 'normal',
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                color: 'var(--text)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                WebkitTextStroke: '1px var(--border)'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text)' }}
            >
              {label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <a
              href="/resume.pdf"
              download
              onClick={() => setMenuOpen(false)}
              className="doodle-font"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                fontSize: '1.2rem', color: 'var(--text)',
                textDecoration: 'none', padding: '0.5rem 1.5rem',
                border: '2px solid var(--border)', borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
              }}
            >
              <IconDownload size={14} /> CV
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="doodle-font"
              style={{
                fontSize: '1.2rem', color: 'var(--bg)',
                textDecoration: 'none', padding: '0.5rem 1.5rem',
                background: 'var(--text)', borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
                border: '2px solid var(--border)',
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
