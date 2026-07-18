'use client'

import dynamic from 'next/dynamic'

const Scene3DInner = dynamic(
  () => import('./Scene3D').then((m) => m.Scene3D),
  { ssr: false }
)

export function Scene3DClient() {
  return <Scene3DInner />
}
