'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/hooks/useGsap'

export function HangingDoodleMarquee() {
  const manRef = useRef<SVGGElement>(null)

  useEffect(() => {
    if (!manRef.current) return

    const ctx = gsap.context(() => {
      // We have multiple men now (one per repeating block), so we animate all of them
      const men = document.querySelectorAll('.hanging-man')
      gsap.set(men, { transformOrigin: '50% 0%' })

      // Swing animation
      gsap.to(men, {
        rotation: 15,
        duration: 1.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      gsap.from(men, {
        rotation: -15,
        duration: 1.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [])

  // The text to duplicate for the marquee effect
  const marqueeText = " * CREATIVE DEVELOPER * DIGITAL STORYTELLER * WEBGL ENTHUSIAST * FULL-STACK ENGINEER"

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        overflow: 'visible',
        padding: '1.5rem 0 8rem 0', // Increased bottom padding so the man stays inside the light area
        borderTop: '3px solid var(--text)',
        borderBottom: '3px solid var(--text)',
        background: 'var(--bg)',
        zIndex: 10,
        marginTop: '2rem'
      }}
    >
      {/* Marquee Text */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', whiteSpace: 'nowrap' }}>
        <div className="marquee-track marquee-track--fwd" style={{ display: 'flex' }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
              <span 
                style={{ 
                  fontFamily: 'var(--font-inter)',
                  fontWeight: 800,
                  fontSize: '2.5rem', 
                  color: 'var(--text)', 
                  paddingRight: '1rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}
              >
                {marqueeText}
              </span>

              {/* The hanging doodle man placed inside the track so he moves with it! */}
              {i === 1 || i === 3 ? (
                <div 
                  style={{
                    position: 'absolute',
                    top: '100%', // Hangs right below the text
                    left: '50%',
                    transform: 'translateX(-50%)',
                    pointerEvents: 'none',
                    zIndex: 20
                  }}
                >
                  <svg className="hanging-man" width="80" height="120" viewBox="0 0 60 100" style={{ overflow: 'visible' }}>
                    {/* The wire attachment point to make it look like he's grabbing the border */}
                    <g stroke="var(--text)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                      {/* Hands grasping the bottom border */}
                      <path d="M 20,-10 L 30,10 L 40,-10" />
                      
                      {/* Arms extending down */}
                      <path d="M 30,10 L 30,35" />
                      
                      {/* Head */}
                      <circle cx="30" cy="45" r="10" fill="var(--bg)" />
                      {/* Eyes */}
                      <circle cx="26" cy="43" r="1.5" fill="var(--text)" stroke="none" />
                      <circle cx="34" cy="43" r="1.5" fill="var(--text)" stroke="none" />
                      {/* Mouth */}
                      <path d="M 27,49 Q 30,52 33,49" />
                      
                      {/* Body */}
                      <path d="M 30,55 L 30,75" />
                      
                      {/* Legs swinging wildly */}
                      <path d="M 30,75 L 15,95" />
                      <path d="M 30,75 L 45,90 L 50,85" />
                    </g>
                  </svg>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
