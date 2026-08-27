'use client'

import { useRef, useEffect, useState } from 'react'
import type { Repo } from '@/lib/github'
import { motion, useAnimation, useInView } from 'framer-motion'
import { gsap } from '@/hooks/useGsap'

function ProjectCard({ repo, index }: { repo: Repo, index: number }) {
  const rot = `rotate-${(index % 4) + 1}`
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor
      className={`doodle-border project-card ${rot}`}
      style={{
        display: 'block',
        padding: '2.5rem',
        width: '400px',
        height: '320px',
        flexShrink: 0,
        textDecoration: 'none',
        color: 'inherit',
        cursor: 'none',
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <div className="masking-tape" style={{ top: '-10px', width: '80px', transform: `translateX(-50%) rotate(${index % 2 === 0 ? '-3deg' : '2deg'})` }}></div>
      {/* Top row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '1.5rem',
          gap: '1rem',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '1.5rem',
            fontWeight: 300,
            letterSpacing: '-0.02em',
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
            paddingTop: '0.4rem',
          }}
        >
          ★ {repo.stargazerCount}
        </span>
      </div>

      {/* Description */}
      <p
        style={{
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          lineHeight: 1.6,
          marginBottom: '1.5rem',
          fontFamily: 'var(--font-inter)',
        }}
      >
        {repo.description ?? 'A narrative yet to be written.'}
      </p>

      {/* Footer */}
      <div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '2.5rem',
          right: '2.5rem',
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
              gap: '0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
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
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              color: 'var(--text)',
              textTransform: 'uppercase',
            }}
          >
            View Live ↗
          </span>
        )}
      </div>

      {/* Hover reveal doodle */}
      <svg className="hover-doodle" style={{ position: 'absolute', top: '1rem', right: '1rem', width: '40px', height: '40px', stroke: 'var(--accent)', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', opacity: 0, transition: 'all 0.3s ease', transform: 'scale(0.5)' }} viewBox="0 0 50 50">
        <path d="M25,5 L30,20 L45,25 L30,30 L25,45 L20,30 L5,25 L20,20 Z" />
      </svg>
    </a>
  )
}

export function ProjectsClient({ repos }: { repos: Repo[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  
  // Section reveal logic
  const sectionRef = useRef<HTMLElement>(null)
  
  useEffect(() => {
    if (carouselRef.current && containerRef.current) {
      setWidth(carouselRef.current.scrollWidth - containerRef.current.offsetWidth)
    }
    
    const el = sectionRef.current
    if (!el) return
    const elements = el.querySelectorAll('.story-reveal')
    elements.forEach((elem) => {
      gsap.fromTo(elem, 
        { opacity: 0, y: 40, filter: 'blur(10px)' },
        { 
          opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: elem, start: 'top 85%' }
        }
      )
    })
  }, [repos])

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        padding: 'clamp(8rem, 15vw, 12rem) 0', // Full bleed for carousel
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <div
        className="story-reveal"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '4rem',
          padding: '0 clamp(1.5rem, 6vw, 4rem)',
          maxWidth: '1400px',
          width: '100%',
          margin: '0 auto 4rem auto',
          gap: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <p className="section-label doodle-font" style={{ marginBottom: '1.5rem', fontSize: '1.25rem', letterSpacing: '0.1em', textTransform: 'none', color: 'var(--accent)' }}>
            Chapter IV
          </p>
          <h2
            className="story-text"
            style={{
              color: 'var(--text)',
            }}
          >
            The <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>Archives</span>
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
            color: 'var(--text-muted)',
            textDecoration: 'none',
            borderBottom: '1px solid var(--text-muted)',
            paddingBottom: '4px',
            transition: 'color 0.4s, border-color 0.4s',
            cursor: 'none',
          }}
          onMouseEnter={(e) => { 
            e.currentTarget.style.color = 'var(--text)'
            e.currentTarget.style.borderColor = 'var(--text)' 
          }}
          onMouseLeave={(e) => { 
            e.currentTarget.style.color = 'var(--text-muted)'
            e.currentTarget.style.borderColor = 'var(--text-muted)' 
          }}
        >
          Explore All Origins →
        </a>
      </div>

      {/* Draggable Carousel */}
      <motion.div 
        ref={containerRef} 
        className="story-reveal"
        style={{ 
          cursor: 'grab', 
          overflow: 'hidden',
          paddingLeft: 'clamp(1.5rem, 6vw, 4rem)', // Align first item with grid
        }}
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div
          ref={carouselRef}
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          whileTap={{ cursor: "grabbing" }}
          style={{
            display: 'flex',
            gap: '2rem',
            paddingRight: 'clamp(1.5rem, 6vw, 4rem)', // Buffer at end
            width: 'max-content'
          }}
        >
          {repos.map((repo, i) => (
            <ProjectCard key={repo.name} repo={repo} index={i} />
          ))}
        </motion.div>
      </motion.div>
      
      {/* Drag Hint */}
      <div 
        className="story-reveal"
        style={{
          textAlign: 'center',
          marginTop: '3rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
        }}
      >
        [ Drag to Explore ]
      </div>
    </section>
  )
}
