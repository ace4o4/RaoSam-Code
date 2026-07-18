'use client'

const SKILLS_ROW1 = [
  'React', 'Next.js', 'TypeScript', 'Three.js', 'WebGL',
  'TailwindCSS', 'GSAP', 'Framer Motion', 'Node.js', 'Express',
  'React', 'Next.js', 'TypeScript', 'Three.js', 'WebGL',
  'TailwindCSS', 'GSAP', 'Framer Motion', 'Node.js', 'Express',
]

const SKILLS_ROW2 = [
  'GraphQL', 'PostgreSQL', 'MongoDB', 'Prisma', 'Docker',
  'AWS', 'Figma', 'Python', 'Redis', 'GitHub Actions',
  'GraphQL', 'PostgreSQL', 'MongoDB', 'Prisma', 'Docker',
  'AWS', 'Figma', 'Python', 'Redis', 'GitHub Actions',
]

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: string[]
  reverse?: boolean
}) {
  return (
    <div
      style={{
        overflow: 'hidden',
        padding: '0.75rem 0',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        marginBottom: '1px',
      }}
    >
      <div
        className={`marquee-track ${reverse ? 'marquee-track--rev' : 'marquee-track--fwd'}`}
      >
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1.25rem',
              marginRight: '0.75rem',
              border: '1px solid var(--border)',
              borderRadius: '100px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
              transition: 'color 0.2s, border-color 0.2s',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: 'var(--accent)',
                opacity: 0.7,
                flexShrink: 0,
              }}
            />
            {skill}
          </span>
        ))}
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
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '0 clamp(1.5rem, 6vw, 4rem)',
          maxWidth: '1400px',
          margin: '0 auto',
          marginBottom: '3.5rem',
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
      <MarqueeRow items={SKILLS_ROW1} />
      <MarqueeRow items={SKILLS_ROW2} reverse />
    </section>
  )
}
