'use client'
import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

const roles = [
  'engineer intelligent AI/ML systems',
  'develop modern full-stack web apps',
  'design computer vision solutions',
  'architect explainable & transparent AI',
  'conduct deep learning research',
]

const techBadges = [
  { label: 'PyTorch', color: '#ee4c2c' },
  { label: 'Next.js', color: '#fff' },
  { label: 'TensorFlow', color: '#ff6f00' },
  { label: 'React', color: '#61dafb' },
  { label: 'Python', color: '#ffd343' },
  { label: 'FastAPI', color: '#009688' },
  { label: 'OpenCV', color: '#5c9bd1' },
  { label: 'LangChain', color: '#1c6b48' },
]

// Seeded pseudo-random to get stable values without Math.random() in render
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

interface Particle {
  left: string
  top: string
  animationDelay: string
  animationDuration: string
  size: number
  type: 'dot' | 'cross' | 'diamond'
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  // Generate particles ONLY on client to avoid SSR hydration mismatch
  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 35 }).map((_, i) => {
      const types: Particle['type'][] = ['dot', 'cross', 'diamond']
      return {
        left: `${seededRandom(i * 7.3) * 100}%`,
        top: `${seededRandom(i * 13.7) * 100}%`,
        animationDelay: `${seededRandom(i * 3.1) * 5}s`,
        animationDuration: `${3 + seededRandom(i * 5.9) * 4}s`,
        size: 2 + Math.floor(seededRandom(i * 2.7) * 3),
        type: types[Math.floor(seededRandom(i * 4.1) * 3)],
      }
    })
    setParticles(generated)
    setMounted(true)
  }, [])

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting) {
      if (charIndex < currentRole.length) {
        timeout = setTimeout(() => setCharIndex(c => c + 1), 80)
        setDisplayText(currentRole.slice(0, charIndex + 1))
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 1800)
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex(c => c - 1), 45)
        setDisplayText(currentRole.slice(0, charIndex - 1))
      } else {
        setIsDeleting(false)
        setRoleIndex(i => (i + 1) % roles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section id="hero" className={styles.hero}>
      {/* Circuit grid overlay */}
      <div className={styles.circuitGrid} />

      {/* Scan line effect */}
      <div className={styles.scanLine} />

      {/* Corner decorations */}
      <div className={`${styles.corner} ${styles.cornerTL}`} />
      <div className={`${styles.corner} ${styles.cornerTR}`} />
      <div className={`${styles.corner} ${styles.cornerBL}`} />
      <div className={`${styles.corner} ${styles.cornerBR}`} />

      {/* Orbs */}
      <div className={`${styles.orb} ${styles.orbCyan}`} />
      <div className={`${styles.orb} ${styles.orbGreen}`} />
      <div className={`${styles.orb} ${styles.orbAmber}`} />

      {/* Particle field - client-only to avoid hydration mismatch */}
      {mounted && (
        <div className={styles.particles}>
          {particles.map((p, i) => (
            <div
              key={i}
              className={`${styles.particle} ${styles[`particle_${p.type}`]}`}
              style={{
                left: p.left,
                top: p.top,
                animationDelay: p.animationDelay,
                animationDuration: p.animationDuration,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* Binary rain column decorations */}
      <div className={styles.binaryCol} style={{ left: '5%' }}>
        01001000 01100101
      </div>
      <div className={styles.binaryCol} style={{ right: '5%' }}>
        10110100 01001101
      </div>

      <div className={styles.content}>
        {/* Status badge */}
        <div className={styles.statusBadge}>
          <span className={styles.statusDot} />
          <span className={styles.statusText}>SYSTEM_STATUS:</span>
          <span className={styles.statusValue}>OPEN_TO_OPPORTUNITIES</span>
        </div>

        <h1 className={styles.name}>
          Hi, I&apos;m <span className="gradient-text">Nikki Mehta</span>
        </h1>

        <div className={styles.roleWrapper}>
          <span className={styles.rolePrefix}>I </span>
          <span className={styles.roleDynamic}>{displayText}</span>
          <span className={styles.cursor}>_</span>
        </div>

        <p className={styles.description}>
          MS in Data Science @ Northeastern University (2026–2028)
          <br />
          B.Tech in AI &amp; Data Science @ DJSCE Mumbai (CGPA 9.48/10) · Researcher &amp; AI Builder
        </p>

        <div className={styles.actions}>
          <a href="#projects" className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Let&apos;s Connect →
          </a>
          <a
            href="/CV_NikkiMehta.pdf"
            download="CV_NikkiMehta.pdf"
            rel="noopener"
            className="btn btn-outline"
          >
            ↓ Resume
          </a>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {[
            { value: '9.48', label: 'CGPA' },
            { value: '4+', label: 'Publications' },
            { value: '5+', label: 'Projects' },
            { value: '3', label: 'Internships' },
          ].map(stat => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Badges */}
      <div className={styles.badges}>
        <p className={styles.badgesLabel}>// tech_stack</p>
        <div className={styles.badgeGrid}>
          {techBadges.map(b => (
            <div key={b.label} className={styles.badge}>
              <span className={styles.badgeDot} style={{ background: b.color }} />
              {b.label}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
        <span>scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
