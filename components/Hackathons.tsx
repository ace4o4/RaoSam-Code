'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/hooks/useGsap'
import { useScrollReveal } from '@/hooks/useGsap'
import { IconTrophy, IconMedal, IconAward, IconStar } from './icons'
import type { FC } from 'react'
import { DoodleDecoration } from './DoodleDecoration'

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
    iconColor: 'var(--text)',
    placement: '1st Place',
    event: 'HackIndia 2024',
    project: 'AI Resume Parser',
    desc: 'Built a GPT-4 powered resume analysis tool with job-fit scoring. Won first place in the AI/ML track among 200+ teams.',
    tech: ['Python', 'OpenAI', 'FastAPI', 'React'],
  },
  {
    icon: IconMedal,
    iconColor: 'var(--text)',
    placement: '2nd Place',
    event: 'HackTheNorth 2023',
    project: 'DevFlow',
    desc: 'Real-time developer productivity tracker that correlates coding sessions with PR velocity and team mood.',
    tech: ['Next.js', 'GraphQL', 'PostgreSQL'],
  },
  {
    icon: IconAward,
    iconColor: 'var(--text)',
    placement: 'Top 10',
    event: 'ETHGlobal Mumbai',
    project: 'DecentralLend',
    desc: 'Decentralised peer-to-peer lending protocol on Ethereum. Smart contracts in Solidity with a React frontend.',
    tech: ['Solidity', 'React', 'ethers.js', 'Hardhat'],
  },
  {
    icon: IconStar,
    iconColor: 'var(--text)',
    placement: 'Finalist',
    event: 'MLH Global Hack Week',
    project: '3D Portfolio Engine',
    desc: 'Open-source WebGL portfolio framework enabling creatives to showcase work in immersive 3D environments.',
    tech: ['Three.js', 'GLSL', 'TypeScript'],
  },
]


export function Hackathons() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)

  // Stagger cards in with subtle rotation
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('.hack-card')
      cards.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 50,
          rotateZ: i % 2 === 0 ? -2 : 2,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hackathons"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 6vw, 4rem)',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative'
      }}
    >
      <DoodleDecoration type="star" style={{ width: '60px', height: '60px', position: 'absolute', top: '10%', right: '10%', color: 'var(--accent)' }} />

      {/* Header */}
      <div className="reveal" style={{ marginBottom: '3.5rem' }}>
        <p className="section-label doodle-font" style={{ marginBottom: '0.75rem', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}>
          05 / Hackathons
        </p>
        <h2
          style={{
            fontFamily: 'var(--display-font)',
            fontSize: 'clamp(3rem, 6vw, 5rem)',
            fontWeight: 'normal',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            color: 'var(--text)',
            lineHeight: 1,
            position: 'relative',
            display: 'inline-block'
          }}
        >
          Wins &amp; achievements
          <DoodleDecoration type="underline" style={{ width: '100%', height: '20px', left: 0, bottom: '-10px', color: 'var(--accent)' }} />
        </h2>
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '2rem',
        }}
      >
        {HACKATHONS.map(({ icon: Icon, iconColor, placement, event, project, desc, tech }, i) => (
          <div
            key={event}
            className={`hack-card doodle-border ${i % 2 === 0 ? 'rotate-1' : 'rotate-2'}`}
            style={{
              padding: '2rem 1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              cursor: 'default',
              transformStyle: 'preserve-3d',
              background: 'var(--bg)',
            }}
          >
            <div className="masking-tape"></div>

            {/* Top */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  color: iconColor,
                  border: '2px solid var(--text)',
                  flexShrink: 0,
                  transform: 'rotate(-5deg)'
                }}
              >
                <Icon size={24} />
              </span>
              <span
                className="doodle-font"
                style={{
                  fontSize: '1.2rem',
                  color: 'var(--text)',
                  padding: '0.25rem 1rem',
                  border: '2px solid var(--text)',
                  borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
                  background: 'var(--accent-dim)'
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
                className="doodle-font"
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  letterSpacing: '0.02em',
                  color: 'var(--text)',
                  lineHeight: 1.1,
                  marginBottom: '0.5rem'
                }}
              >
                {project}
              </h3>
            </div>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                flex: 1,
              }}
            >
              {desc}
            </p>

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
              {tech.map((t) => (
                <span
                  key={t}
                  className="doodle-font"
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text)',
                    padding: '0.1rem 0.6rem',
                    border: '1px solid var(--text)',
                    borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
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
