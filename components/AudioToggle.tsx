'use client'

import { useState } from 'react'
import { IconVolume, IconVolumeX } from './icons'

export function AudioToggle() {
  const [muted, setMuted] = useState(true)

  const toggle = () => {
    const v = (window as any).__videoEl as HTMLVideoElement | undefined
    if (v) v.muted = !v.muted
    setMuted((m) => !m)
  }

  return (
    <button
      onClick={toggle}
      aria-label={muted ? 'Unmute video' : 'Mute video'}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: 'rgba(8,4,6,0.55)',
        border: '1px solid var(--border)',
        borderRadius: '100px',
        padding: '0.45rem 1rem',
        color: muted ? 'rgba(253,240,244,0.4)' : 'var(--accent)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        cursor: 'none',
        backdropFilter: 'blur(12px)',
        transition: 'color 0.25s, border-color 0.25s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
    >
      {muted ? <IconVolumeX size={14} /> : <IconVolume size={14} />}
      {muted ? 'Sound off' : 'Sound on'}
    </button>
  )
}
