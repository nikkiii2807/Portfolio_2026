import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nikki Mehta — AI Engineer & Researcher',
  description:
    'Portfolio of Nikki Mehta — B.Tech in AI & Data Science at DJSCE Mumbai (CGPA 9.48). Full-stack developer, ML researcher, and builder of intelligent systems. Seeking Masters 2026.',
  keywords: [
    'Nikki Mehta', 'AI Engineer', 'Data Science', 'Machine Learning',
    'Full Stack Developer', 'Portfolio', 'DJSCE', 'Mumbai', 'XAI',
    'Computer Vision', 'React', 'Next.js', 'TensorFlow'
  ],
  openGraph: {
    title: 'Nikki Mehta — AI Engineer & Researcher',
    description: 'Full-stack developer and AI/ML researcher with 9.48 CGPA. Published researcher. Built production AI products.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
