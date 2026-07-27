import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Skills } from '@/components/Skills'
import { ProjectsClient } from '@/components/ProjectsClient'
import { Experience } from '@/components/Experience'
import { Hackathons } from '@/components/Hackathons'
import { Contact } from '@/components/Contact'
import { AudioToggle } from '@/components/AudioToggle'
import { Scene3DClient } from '@/components/Scene3DClient'
import { fetchGithubProjects } from '@/lib/github'

export default async function Home() {
  const repos = await fetchGithubProjects()

  return (
    <>
      {/* ── Fixed 3D canvas — always full-screen, behind HTML ─────────────── */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <Scene3DClient />
      </div>

      {/* ── Fixed UI chrome ───────────────────────────────────────────────── */}
      <Navbar />
      <AudioToggle />

      {/* ── Scrollable content ────────────────────────────────────────────── */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <About />
        <Skills />
        <ProjectsClient repos={repos} />
        <Experience />
        <Hackathons />
        {/* ── Contact and Footer with glassmorphic overlay over WebGL ── */}
        <div
          style={{
            position: 'relative',
            background: 'rgba(8, 8, 8, 0.65)',
            backdropFilter: 'blur(2.5px)',
            WebkitBackdropFilter: 'blur(2.5px)',
            borderTop: '1px solid var(--border)',
            width: '100%',
          }}
        >
          <Contact />
          
          <footer
            style={{
              padding: '1.5rem clamp(1.5rem, 6vw, 4rem)',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              © 2026 Satyam Yadav
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
              Built with Next.js · Three.js · WebGL
            </p>
          </footer>
        </div>
      </main>
    </>
  )
}
