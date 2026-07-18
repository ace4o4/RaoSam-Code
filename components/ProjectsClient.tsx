'use client'

import { useEffect, useRef } from 'react'
import type { Repo } from '@/lib/github'

function ProjectCard({ repo }: { repo: Repo }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor
      style={{
        display: 'block',
        padding: '2rem',
        border: '1px solid var(--border)',
        borderRadius: '1.25rem',
        background: 'var(--bg-secondary)',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'border-color 0.25s, transform 0.25s, box-shadow 0.25s',
        cursor: 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.borderColor = 'var(--accent)'
        el.style.transform = 'translateY(-4px)'
        el.style.boxShadow = '0 20px 60px -10px var(--shadow)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.borderColor = 'var(--border)'
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Top row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '1rem',
          gap: '1rem',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '1.35rem',
            fontWeight: 700,
            color: 'var(--text)',
          }}
        >
          {repo.name}
        </h3>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            flexShrink: 0,
            paddingTop: '0.2rem',
          }}
        >
          ★ {repo.stargazerCount}
        </span>
      </div>

      {/* Description */}
      <p
        style={{
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          lineHeight: 1.7,
          marginBottom: '1.5rem',
          fontFamily: 'var(--font-inter)',
        }}
      >
        {repo.description ?? 'No description.'}
      </p>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        {repo.primaryLanguage && (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: repo.primaryLanguage.color,
                flexShrink: 0,
              }}
            />
            {repo.primaryLanguage.name}
          </span>
        )}
        {repo.homepageUrl && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.1em',
              color: 'var(--accent)',
              textTransform: 'uppercase',
            }}
          >
            Live ↗
          </span>
        )}
      </div>
    </a>
  )
}

export function ProjectsClient({ repos }: { repos: Repo[] }) {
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
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <div
        className="reveal"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '3.5rem',
          gap: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <p className="section-label" style={{ marginBottom: '0.75rem' }}>
            03 / Projects
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--text)',
            }}
          >
            Selected work
          </h2>
        </div>
        <a
          href="https://github.com/RaoSam-Code"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            textDecoration: 'none',
            borderBottom: '1px solid var(--accent)',
            paddingBottom: '2px',
            transition: 'opacity 0.2s',
            cursor: 'none',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          View all on GitHub →
        </a>
      </div>

      {/* Grid */}
      <div
        className="stagger"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))',
          gap: '1.5rem',
        }}
      >
        {repos.map((repo, i) => (
          <div key={repo.name} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <ProjectCard repo={repo} />
          </div>
        ))}
      </div>
    </section>
  )
}
