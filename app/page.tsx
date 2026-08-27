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
import { CloudDivider } from '@/components/CloudDivider'
import { Storyline } from '@/components/Storyline'
import { HangingDoodleMarquee } from '@/components/HangingDoodleMarquee'
import { DarkStorySection } from '@/components/DarkStorySection'
import { fetchGithubProjects } from '@/lib/github'

export default async function Home() {
  const repos = await fetchGithubProjects()

  return (
    <>
      <div className="cinematic-bg" />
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

      {/* ── Scrollable Storytelling Content ───────────────────────────────── */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Storyline />
        
        <Hero />
        <HangingDoodleMarquee />
        <DarkStorySection />
        <CloudDivider />
        <About />
        <CloudDivider />
        <Skills />
        <CloudDivider />
        <ProjectsClient repos={repos} />
        <CloudDivider />
        <Experience />
        <CloudDivider />
        <Hackathons />
        <CloudDivider />
        
        {/* ── Contact and Footer with minimal glass overlay ── */}
        <div className="glass-3d" style={{ width: '100%', position: 'relative' }}>
          <Contact />
          
          <footer
            style={{
              padding: '2rem clamp(1.5rem, 6vw, 4rem)',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              © 2026 Satyam Yadav
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
              A Story Built with Next.js & WebGL
            </p>
          </footer>
        </div>
      </main>
    </>
  )
}
