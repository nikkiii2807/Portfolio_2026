'use client'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.divider} />
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.logo}>
            <span style={{ color: 'var(--text-muted)' }}>&lt;</span>
            <span className="gradient-text" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>Nikki</span>
            <span style={{ color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)' }}>.dev</span>
            <span style={{ color: 'var(--text-muted)' }}>/&gt;</span>
          </span>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Nikki Mehta · Built with Next.js · Hosted on Vercel
          </p>
        </div>

        <div className={styles.links}>
          {[
            { label: 'GitHub', href: 'https://github.com/nikkiii2807/' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikki-mehta-21b963347/' },
            { label: 'Email', href: 'mailto:nikkimehta2807@gmail.com' },
          ].map(link => (
            <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener" className={styles.link}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
