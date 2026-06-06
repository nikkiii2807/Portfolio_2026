'use client'
import styles from './Achievements.module.css'

const achievements = [
  {
    title: "1st Prize - Women's Cricket Tournament",
    year: '2025',
    icon: '🏏',
    color: '#10b981',
    issuer: 'Trinity 2025',
    desc: "Secured first place in the annual inter-collegiate women's cricket tournament, demonstrating exceptional team coordination, leadership, and athletic dedication.",
    tags: ['Cricket', 'Sports', 'Team Leadership'],
  },
  {
    title: 'PwC Switzerland PowerBI Job Simulation',
    year: '2024',
    icon: '📊',
    color: '#f59e0b',
    issuer: 'PwC Switzerland via Forage',
    desc: 'Completed advanced data visualization simulation, strengthening analytical and business intelligence capabilities for client-focused solutions.',
    tags: ['Power BI', 'Data Visualization', 'Business Intelligence'],
  },
  {
    title: 'JPMC Security Job Simulation',
    year: '2024',
    icon: '🔒',
    color: '#06b6d4',
    issuer: 'JPMorgan Chase & Co. via Forage',
    desc: 'Enhanced expertise in fraud detection, application security, and ML-based email classification, gaining insights into financial crime analysis and cybersecurity.',
    tags: ['Cybersecurity', 'Fraud Detection', 'ML Classification'],
  },
]

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🏆 Recognition</div>
          <h2 className="section-title">Achievements & Awards</h2>
          <p className="section-subtitle">
            Industry simulations and recognition from global organizations.
          </p>
        </div>

        <div className={styles.grid}>
          {achievements.map((ach, i) => (
            <div key={i} className={`card ${styles.card}`} style={{ '--ach-color': ach.color } as React.CSSProperties}>
              <div className={styles.iconWrap} style={{ background: `${ach.color}18`, borderColor: `${ach.color}35` }}>
                <span className={styles.icon}>{ach.icon}</span>
              </div>
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.issuer}>{ach.issuer}</span>
                  <span className={styles.year}>{ach.year}</span>
                </div>
                <h3 className={styles.title}>{ach.title}</h3>
                <p className={styles.desc}>{ach.desc}</p>
                <div className={styles.tags}>
                  {ach.tags.map(t => <span key={t} className="tag tag-teal">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
