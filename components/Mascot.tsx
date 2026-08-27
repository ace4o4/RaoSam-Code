'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from '@/hooks/useGsap'

export function Mascot() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<SVGGElement>(null)
  const tailRef = useRef<SVGPathElement>(null)
  const [speech, setSpeech] = useState('Meow! What\'s up?')
  const [showSpeech, setShowSpeech] = useState(false)

  // Auto-hide speech bubble after a few seconds
  useEffect(() => {
    if (showSpeech) {
      const timer = setTimeout(() => setShowSpeech(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [showSpeech])

  useEffect(() => {
    if (!headRef.current || !tailRef.current || !containerRef.current) return

    const ctx = gsap.context(() => {
      // Correctly set SVG transform origins using GSAP instead of invalid inline attributes
      gsap.set(headRef.current, { transformOrigin: '50px 45px' })
      gsap.set(tailRef.current, { transformOrigin: 'left bottom' })

      // QuickTo for head rotation based on mouse position
      const rotateHead = gsap.quickTo(headRef.current, 'rotation', { duration: 0.5, ease: 'power3.out' })
      const moveHeadX = gsap.quickTo(headRef.current, 'x', { duration: 0.5, ease: 'power3.out' })
      const moveHeadY = gsap.quickTo(headRef.current, 'y', { duration: 0.5, ease: 'power3.out' })
      
      // Move the ENTIRE body slightly towards the mouse
      const moveBodyX = gsap.quickTo(containerRef.current, 'x', { duration: 1.2, ease: 'power3.out' })
      const moveBodyY = gsap.quickTo(containerRef.current, 'y', { duration: 1.2, ease: 'power3.out' })

      const handleMouseMove = (e: MouseEvent) => {
        if (!headRef.current) return // Safety check
        const rect = headRef.current.getBoundingClientRect()
        // Cat's head center point
        const headX = rect.left + rect.width / 2
        const headY = rect.top + rect.height / 2
        
        const deltaX = e.clientX - headX
        const deltaY = e.clientY - headY
        
        // Calculate angle in degrees
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI)
        
        // Clamp the angle so the cat doesn't break its neck
        let clampedAngle = angle
        if (clampedAngle > 45 && clampedAngle < 135) clampedAngle = 45 // looking down-right max
        else if (clampedAngle >= 135 || clampedAngle <= -135) clampedAngle = -45 // looking left max
        else if (clampedAngle < -45) clampedAngle = -45 // looking up-right max
        
        rotateHead(clampedAngle * 0.3)
        moveHeadX(deltaX * 0.01)
        moveHeadY(deltaY * 0.01)
        
        // Body follows mouse slightly
        moveBodyX(deltaX * 0.04)
        moveBodyY(deltaY * 0.04)
      }

      window.addEventListener('mousemove', handleMouseMove)

      // Tail wagging animation on scroll
      const tailAnim = gsap.to(tailRef.current, {
        rotation: 30,
        duration: 0.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        paused: true
      })

      let scrollTimeout: NodeJS.Timeout
      const handleScroll = () => {
        tailAnim.play()
        clearTimeout(scrollTimeout)
        scrollTimeout = setTimeout(() => {
          tailAnim.pause()
          gsap.to(tailRef.current, { rotation: 0, duration: 0.5 })
        }, 150)
      }

      window.addEventListener('scroll', handleScroll, { passive: true })

      // Continuous floating animation so it catches the eye
      gsap.to(containerRef.current, {
        y: '-=10',
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      })

      // Move the cat globally based on scroll progress
      gsap.to(containerRef.current, {
        y: -150, // Move up slightly as we scroll down
        x: -50,
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        }
      })

      return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  })

  return () => ctx.revert()
}, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'auto',
      }}
    >
      {/* Speech Bubble */}
      <div 
        className="mascot-speech"
        style={{
          fontFamily: 'var(--doodle-font)',
          background: 'var(--bg)',
          border: '2px solid var(--text)',
          borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
          padding: '0.75rem 1.2rem',
          fontSize: '1.2rem',
          color: 'var(--text)',
          marginBottom: '1rem',
          boxShadow: '4px 4px 0px var(--accent-dim)',
          opacity: showSpeech ? 1 : 0,
          transform: showSpeech ? 'translateY(0) rotate(2deg)' : 'translateY(10px) rotate(-2deg)',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          pointerEvents: 'none'
        }}
      >
        {speech}
        {/* Pointer of speech bubble */}
        <svg style={{ position: 'absolute', bottom: '-10px', right: '20px', width: '15px', height: '15px' }}>
          <path d="M0,0 L15,0 L5,15 Z" fill="var(--bg)" stroke="var(--text)" strokeWidth="2" />
        </svg>
      </div>

      {/* Swag Cat SVG */}
      <svg
        width="130"
        height="130"
        viewBox="0 0 100 100"
        style={{ 
          overflow: 'visible', 
          cursor: 'pointer',
          filter: 'drop-shadow(0px 8px 12px rgba(0,0,0,0.15))' 
        }}
        onClick={() => {
          const messages = ["Meow!", "Keep going!", "I'm watching you...", "Nice scroll!", "I like fish.", "Click around!"]
          setSpeech(messages[Math.floor(Math.random() * messages.length)])
          setShowSpeech(true)
          
          // Little jump animation on click
          gsap.fromTo(containerRef.current, 
            { scale: 0.9 }, 
            { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.3)" }
          )
        }}
      >
        <g stroke="var(--text)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Tail */}
          <path ref={tailRef} d="M 70,80 Q 90,90 95,60" />
          
          {/* Body */}
          <path d="M 35,90 Q 30,50 50,55 Q 70,50 65,90 Z" fill="var(--glass)" />
          
          {/* Head Group */}
          <g ref={headRef}>
            {/* Ears */}
            <path d="M 35,45 L 30,25 L 45,35" fill="var(--bg)" />
            <path d="M 65,45 L 70,25 L 55,35" fill="var(--bg)" />
            
            {/* Face */}
            <circle cx="50" cy="45" r="18" fill="var(--bg)" />
            
            {/* Swag Sunglasses */}
            <path d="M 34,42 L 66,42 L 64,48 L 54,48 L 50,45 L 46,48 L 36,48 Z" fill="var(--text)" />
            
            {/* Nose/Mouth */}
            <path d="M 48,53 L 50,55 L 52,53" />
            <path d="M 45,55 Q 50,60 55,55" />
          </g>
        </g>
      </svg>
    </div>
  )
}
