'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from '@/hooks/useGsap'

const SKILL_CATEGORIES = [
  {
    title: 'Frontend & UI',
    skills: ['React', 'Next.js', 'Vue', 'Framer Motion', 'Three.js', 'WebGL', 'Tailwind CSS', 'GSAP', 'Zustand']
  },
  {
    title: 'Backend & Data',
    skills: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Supabase', 'GraphQL', 'Redis']
  },
  {
    title: 'Infrastructure & Tools',
    skills: ['AWS', 'Docker', 'Vercel', 'GitHub Actions', 'Linux', 'Figma', 'Git', 'Nginx']
  }
]

function AccordionRow({ 
  category, 
  isActive, 
  onClick 
}: { 
  category: typeof SKILL_CATEGORIES[0], 
  isActive: boolean, 
  onClick: () => void 
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!contentRef.current || !iconRef.current) return
    
    if (isActive) {
      gsap.to(contentRef.current, { 
        height: 'auto', 
        opacity: 1, 
        duration: 0.6, 
        ease: 'power3.out' 
      })
      gsap.to(iconRef.current, {
        rotate: 45,
        duration: 0.4,
        ease: 'back.out(1.5)'
      })
    } else {
      gsap.to(contentRef.current, { 
        height: 0, 
        opacity: 0, 
        duration: 0.5, 
        ease: 'power3.inOut' 
      })
      gsap.to(iconRef.current, {
        rotate: 0,
        duration: 0.4,
        ease: 'power3.inOut'
      })
    }
  }, [isActive])

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button 
        onClick={onClick}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '2.5rem 0',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <h3 
          style={{
            fontFamily: 'var(--display-font)',
            fontSize: 'clamp(2.5rem, 4vw, 5rem)',
            textTransform: 'uppercase',
            color: isActive ? 'var(--accent)' : 'var(--text)',
            transition: 'color 0.3s ease',
            lineHeight: 1,
            margin: 0
          }}
        >
          {category.title}
        </h3>
        <span 
          ref={iconRef}
          style={{
            fontSize: 'clamp(2rem, 3vw, 4rem)',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-inter)',
            fontWeight: 300,
            lineHeight: 1
          }}
        >
          +
        </span>
      </button>
      
      <div 
        ref={contentRef} 
        style={{ 
          height: 0, 
          overflow: 'hidden', 
          opacity: 0 
        }}
      >
        <div 
          style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '1rem',
            paddingBottom: '3rem'
          }}
        >
          {category.skills.map((skill, j) => (
            <span 
              key={j}
              className="premium-panel"
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--text)',
                padding: '0.8rem 1.5rem',
                borderRadius: '8px',
                letterSpacing: '0.05em',
                background: 'rgba(255,255,255,0.03)'
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(0)
  
  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(el, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 75%',
        }
      }
    )
  }, [])

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: 'clamp(1rem, 2vw, 2rem) clamp(1.5rem, 6vw, 4rem)', // Extremely tight vertical padding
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

      {/* Editorial Accordion */}
      <div 
        style={{
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {SKILL_CATEGORIES.map((category, i) => (
          <AccordionRow 
            key={i} 
            category={category} 
            isActive={activeIndex === i}
            onClick={() => setActiveIndex(activeIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  )
}
