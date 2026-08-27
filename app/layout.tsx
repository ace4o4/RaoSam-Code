import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Cursor } from '@/components/Cursor'
import { SmoothScroll } from '@/components/SmoothScroll'
import { Mascot } from '@/components/Mascot'

import localFont from 'next/font/local'

const parisian = localFont({
  src: '../public/fonts/PARISIAN.ttf',
  variable: '--font-parisian',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Satyam Yadav — Full-Stack Developer',
  description:
    'Portfolio of Satyam Yadav — Full-Stack Developer crafting high-performance web experiences with React, Next.js, Three.js, and more.',
  keywords: ['Satyam Yadav', 'Full-Stack Developer', 'React', 'Next.js', 'Three.js', 'Portfolio'],
  authors: [{ name: 'Satyam Yadav', url: 'https://luxelaps.xyz' }],
  openGraph: {
    title: 'Satyam Yadav — Full-Stack Developer',
    description: 'Full-Stack Developer crafting high-performance web experiences.',
    url: 'https://luxelaps.xyz',
    siteName: 'Satyam Yadav',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Satyam Yadav — Full-Stack Developer',
    description: 'Full-Stack Developer crafting high-performance web experiences.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${parisian.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body suppressHydrationWarning>
        <SmoothScroll>
          <Cursor />
          <Mascot />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
