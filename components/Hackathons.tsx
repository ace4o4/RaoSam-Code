'use client'

import { useEffect, useRef } from 'react'
import { IconTrophy, IconMedal, IconAward, IconStar } from './icons'
import type { FC } from 'react'


const HACKATHONS: {
  icon: FC<{ size?: number }>
  iconColor: string
  placement: string
  event: string
  project: string
  desc: string
  tech: string[]
}[] = [
  {
    icon: IconTrophy,
    iconColor: 'hsl(45, 90%, 55%)',
    placement: '1st Place',
    event: 'HackIndia 2024',
    project: 'AI Resume Parser',
    desc: 'Built a GPT-4 powered resume analysis tool with job-fit scoring. Won first place in the AI/ML track among 200+ teams.',
    tech: ['Python', 'OpenAI', 'FastAPI', 'React'],
  },
  {
    icon: IconMedal,
    iconColor: 'hsl(210, 15%, 70%)',
    placement: '2nd Place',
    event: 'HackTheNorth 2023',
    project: 'DevFlow',
    desc: 'Real-time developer productivity tracker that correlates coding sessions with PR velocity and team mood.',
    tech: ['Next.js', 'GraphQL', 'PostgreSQL'],
  },
  {
    icon: IconAward,
    iconColor: 'hsl(28, 70%, 55%)',
    placement: 'Top 10',
    event: 'ETHGlobal Mumbai',
    project: 'DecentralLend',
    desc: 'Decentralised peer-to-peer lending protocol on Ethereum. Smart contracts in Solidity with a React frontend.',
    tech: ['Solidity', 'React', 'ethers.js', 'Hardhat'],
  },
  {
    icon: IconStar,
    iconColor: 'var(--accent)',
    placement: 'Finalist',
    event: 'MLH Global Hack Week',
    project: '3D Portfolio Engine',
    desc: 'Open-source WebGL portfolio framework enabling creatives to showcase work in immersive 3D environments.',
    tech: ['Three.js', 'GLSL', 'TypeScript'],
  },
]


export function Hackathons() {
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
      id="hackathons"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <div className="reveal" style={{ marginBottom: '3.5rem' }}>
        <p className="section-label" style={{ marginBottom: '0.75rem' }}>
          05 / Hackathons
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            color: 'var(--text)',
          }}
        >
          Wins &amp; achievements
        </h2>
      </div>

      {/* Grid */}
      <div
        className="stagger"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '1.25rem',
        }}
      >
        {HACKATHONS.map(({ icon: Icon, iconColor, placement, event, project, desc, tech }, i) => (
          <div
            key={event}
            className="reveal"
            style={{
              transitionDelay: `${i * 80}ms`,
              padding: '1.75rem',
              border: '1px solid var(--border)',
              borderRadius: '1.25rem',
              background: 'var(--bg-secondary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              transition: 'border-color 0.2s, transform 0.2s',
              cursor: 'default',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--accent)'
              el.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--border)'
              el.style.transform = 'translateY(0)'
            }}
          >
            {/* Top */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '2.25rem',
                  height: '2.25rem',
                  borderRadius: '0.6rem',
                  background: `color-mix(in srgb, ${iconColor} 15%, transparent)`,
                  color: iconColor,
                  flexShrink: 0,
                }}
              >
                <Icon size={18} />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  padding: '0.25rem 0.75rem',
                  border: '1px solid var(--accent-dim)',
                  borderRadius: '100px',
                }}
              >
                {placement}
              </span>
            </div>

            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  marginBottom: '0.3rem',
                }}
              >
                {event}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: 'var(--text)',
                }}
              >
                {project}
              </h3>
            </div>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.875rem',
                lineHeight: 1.7,
                flex: 1,
              }}
            >
              {desc}
            </p>

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    padding: '0.2rem 0.6rem',
                    border: '1px solid var(--border)',
                    borderRadius: '100px',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
