import type { Metadata } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Cursor } from '@/components/Cursor'
import { SmoothScroll } from '@/components/SmoothScroll'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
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
      className={`${cormorant.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body>
        <SmoothScroll>
          <Cursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
