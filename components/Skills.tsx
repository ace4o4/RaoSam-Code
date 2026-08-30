'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'

const SKILL_CATEGORIES = [
  {
    title: 'Frontend & UI',
    skills: ['React', 'Next.js', 'Vue', 'Framer Motion', 'Three.js', 'WebGL', 'Tailwind CSS']
  },
  {
    title: 'Backend & Data',
    skills: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Supabase', 'GraphQL']
  },
  {
    title: 'Infrastructure & Tools',
    skills: ['AWS', 'Docker', 'Vercel', 'GitHub Actions', 'Linux', 'Figma', 'Git']
  }
]

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const elements = el.querySelectorAll('.story-reveal')
    
    elements.forEach((elem) => {
      gsap.fromTo(elem, 
        { opacity: 0, y: 30, filter: 'blur(10px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          }
        }
      )
    })
  }, [])

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: 'clamp(3rem, 5vw, 6rem) clamp(1.5rem, 6vw, 4rem)', // Reduced vertical padding to cut white space
        maxWidth: '1400px',
        margin: '0 auto',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Header */}
      <div
        className="story-reveal"
        style={{
          marginBottom: '5rem',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <p className="section-label doodle-font" style={{ marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}>
            Chapter III
          </p>
          <h2
            className="story-text"
            style={{ color: 'var(--text)' }}
          >
            The <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>Arsenal</span>
          </h2>
        </div>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '1rem',
            maxWidth: '380px',
            lineHeight: 1.7,
            fontFamily: 'var(--font-inter)',
          }}
        >
          Tools and technologies I command to bring digital concepts into reality. Precision and performance are paramount.
        </p>
      </div>

      {/* Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
        }}
      >
        {SKILL_CATEGORIES.map((category, i) => {
          const rotateClass = `rotate-${(i % 4) + 1}`
          return (
          <div key={i} className={`story-reveal doodle-border ${rotateClass}`} style={{ padding: '2.5rem 2rem', background: 'var(--glass)' }}>
            <div className="masking-tape" style={{ transform: `translateX(-50%) rotate(${i % 2 === 0 ? '-3deg' : '2deg'})` }}></div>
            <h3
              style={{
                fontFamily: 'var(--doodle-font)',
                fontSize: '1.75rem',
                color: 'var(--text)',
                paddingBottom: '1.25rem',
                borderBottom: '2px dashed var(--border)',
                marginBottom: '1.5rem',
              }}
            >
              {category.title}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {category.skills.map((skill, j) => (
                <span 
                  key={j}
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--text)',
                    background: 'var(--bg-secondary)',
                    padding: '0.4rem 1rem',
                    borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
                    border: '1px solid var(--border)',
                    boxShadow: '2px 2px 0px var(--accent-dim)'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )})}
      </div>
    </section>
  )
}
