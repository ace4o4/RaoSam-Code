'use client'

import {
  SiFlutter, SiVuedotjs, SiReact, SiNextdotjs, SiVite, SiFigma, SiFramer, SiThreedotjs,
  SiGraphql, SiPython, SiFastapi, SiPostman, SiSupabase, SiFirebase, SiMongodb, SiSqlite,
  SiDocker, SiRender, SiVercel, SiNetlify, SiGit, SiGithub, SiGithubactions, SiCloudinary, SiDigitalocean
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa'

const ROW1 = [
  { name: 'Flutter', icon: SiFlutter },
  { name: 'Vue', icon: SiVuedotjs },
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Vite', icon: SiVite },
  { name: 'Figma', icon: SiFigma },
  { name: 'Framer Motion', icon: SiFramer },
  { name: 'Three.js', icon: SiThreedotjs },
  { name: 'shadcn/ui', icon: null },
]

const ROW2 = [
  { name: 'GraphQL', icon: SiGraphql },
  { name: 'Python', icon: SiPython },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'Postman', icon: SiPostman },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'SQLite', icon: SiSqlite },
]

const ROW3 = [
  { name: 'Docker', icon: SiDocker },
  { name: 'Heroku', icon: null },
  { name: 'Render', icon: SiRender },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Netlify', icon: SiNetlify },
  { name: 'Azure', icon: null },
  { name: 'AWS', icon: FaAws },
  { name: 'Git', icon: SiGit },
  { name: 'GitHub', icon: SiGithub },
  { name: 'GitHub Actions', icon: SiGithubactions },
  { name: 'Cloudinary', icon: SiCloudinary },
  { name: 'DigitalOcean', icon: SiDigitalocean },
  { name: 'Boot.dev', icon: null },
]

function MarqueeRow({ items, direction = 'fwd' }: { items: any[], direction?: 'fwd' | 'rev' }) {
  const content = (
    <div style={{ display: 'flex', gap: '4rem', paddingRight: '4rem', alignItems: 'center' }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          {item.icon && <item.icon style={{ fontSize: '2.5rem', color: '#fff', opacity: 0.9 }} />}
          <span style={{ fontSize: '2rem', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', fontFamily: 'var(--font-inter)', letterSpacing: '-0.03em', opacity: 0.9 }}>
            {item.name}
          </span>
        </div>
      ))}
    </div>
  )

  return (
    <div style={{
      width: '100%',
      overflow: 'hidden',
      padding: '2.5rem 0',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      background: 'rgba(0, 0, 0, 0.2)',
      backdropFilter: 'blur(10px)',
      marginTop: '-1px' // collapse borders
    }}>
      <div className={`marquee-track marquee-track--${direction}`}>
        {content}
        {content}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: 'clamp(5rem, 10vw, 8rem) 0',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 10, // above canvas
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '0 clamp(1.5rem, 6vw, 4rem)',
          maxWidth: '1400px',
          margin: '0 auto',
          marginBottom: '4rem',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <p className="section-label" style={{ marginBottom: '0.75rem' }}>
            02 / Skills
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--text)',
            }}
          >
            What I work with
          </h2>
        </div>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            maxWidth: '320px',
            lineHeight: 1.7,
            fontFamily: 'var(--font-inter)',
          }}
        >
          A curated set of tools I reach for daily — from UI to infrastructure.
        </p>
      </div>

      {/* Marquees */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <MarqueeRow items={ROW1} direction="fwd" />
        <MarqueeRow items={ROW2} direction="rev" />
        <MarqueeRow items={ROW3} direction="fwd" />
      </div>
    </section>
  )
}
