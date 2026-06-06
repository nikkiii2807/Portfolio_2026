'use client'
import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Replace with your Formspree form ID to receive emails directly in your inbox.
    // e.g. 'mqkvzgbw'. If left empty, it will fall back to opening your local email client.
    const FORMSPREE_FORM_ID = 'mjgdgzgp' 

    if (FORMSPREE_FORM_ID) {
      setStatus('sending')
      try {
        const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        })

        if (response.ok) {
          setStatus('sent')
          setFormData({ name: '', email: '', subject: '', message: '' })
          return
        }
      } catch (error) {
        console.error('Error sending message:', error)
      }
    }

    // Fallback: Open mailto client prefilled
    const { name, email, subject, message } = formData
    const mailto = `mailto:nikkimehta2807@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Nikki,\n\nMy name is ${name} (${email}).\n\n${message}`)}`
    window.open(mailto)
    setStatus('sent')
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.orbBottom} />
      <div className="container">
        <div className="section-header">
          <div className="section-badge">✉️ Contact</div>
          <h2 className="section-title">Let&apos;s Talk</h2>
          <p className="section-subtitle">
            Open to research collaborations, Masters opportunities, and interesting projects.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Info */}
          <div className={styles.info}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Get in Touch</h3>
              <p className={styles.infoText}>
                Whether you&apos;re a Masters program, recruiter, researcher, or just want to say hi —
                I&apos;d love to connect. My inbox is always open.
              </p>

              <div className={styles.contactLinks}>
                <a href="mailto:nikkimehta2807@gmail.com" className={styles.contactLink}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(124,58,237,0.15)', color: '#a78bfa' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,12 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLinkLabel}>Email</div>
                    <div className={styles.contactLinkValue}>nikkimehta2807@gmail.com</div>
                  </div>
                </a>

                <a href="tel:+918108728754" className={styles.contactLink}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(6,182,212,0.15)', color: '#67e8f9' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLinkLabel}>Phone</div>
                    <div className={styles.contactLinkValue}>+91 8108728754</div>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/nikki-mehta-21b963347/" target="_blank" rel="noopener" className={styles.contactLink}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(10,102,194,0.15)', color: '#60a5fa' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLinkLabel}>LinkedIn</div>
                    <div className={styles.contactLinkValue}>Nikki Mehta</div>
                  </div>
                </a>

                <a href="https://github.com/nikkiii2807/" target="_blank" rel="noopener" className={styles.contactLink}>
                  <div className={styles.contactIcon} style={{ background: 'rgba(255,255,255,0.08)', color: '#e2e8f0' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLinkLabel}>GitHub</div>
                    <div className={styles.contactLinkValue}>nikkiii2807</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className={`card ${styles.form}`} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className={styles.input}
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className={styles.input}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="e.g. Masters collaboration, Internship opportunity..."
                className={styles.input}
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project, program, or just say hi..."
                className={`${styles.input} ${styles.textarea}`}
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button id="contact-submit" type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={status === 'sent'}>
              {status === 'sent'
                ? '✓ Message Sent!'
                : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Send Message
                  </>
                )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
