'use client'
import styles from './Experience.module.css'

const experiences = [
  {
    company: 'Nine Agents',
    role: 'Full Stack Developer Intern',
    duration: 'Jan 2026 – Present',
    location: 'Remote',
    type: 'Internship',
    color: '#7c3aed',
    logo: '9',
    points: [
      'Developed and delivered scalable websites for clients using Next.js with modern UI and optimized performance.',
      'Designed backend systems using Supabase PostgreSQL and implemented secure authentication with Supabase Auth, Firebase, and Google OAuth.',
      'Built custom automations to streamline client workflows and improve system efficiency.',
    ],
    tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Firebase', 'OAuth'],
  },
  {
    company: 'NextGen Research & Innovation Hub',
    role: 'Research Intern',
    duration: 'Dec 2024 – Jan 2025',
    location: 'Mumbai, India',
    type: 'Internship',
    color: '#10b981',
    logo: 'NG',
    points: [
      'Conducted an extensive literature review to identify emerging research trends and methodologies in AI and data-driven systems.',
      'Assisted in data-driven experimental design and analysis, ensuring accuracy and reproducibility of results.',
    ],
    tags: ['AI Research', 'Literature Review', 'Data Analysis', 'Experimental Design'],
  },
  {
    company: 'JPMorgan Chase & Co.',
    role: 'Software Engineering Trainee',
    duration: 'Apr 2024 – Oct 2024',
    location: 'External Engagement Program',
    type: 'Trainee',
    color: '#06b6d4',
    logo: 'JP',
    points: [
      'Learned RESTful API design principles and implementation best practices for building scalable enterprise applications.',
      'Gained hands-on experience with MERN stack (MongoDB, Express.js, React.js, Node.js) development through industry-focused projects and technical workshops.',
    ],
    tags: ['RESTful APIs', 'MERN Stack', 'MongoDB', 'React.js', 'Node.js'],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">💼 Experience</div>
          <h2 className="section-title">Where I&apos;ve Worked</h2>
          <p className="section-subtitle">
            Industry experience building scalable systems and enterprise software.
          </p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={i} className={styles.item}>
              {/* Timeline line & dot */}
              <div className={styles.timelineLeft}>
                <div
                  className={styles.dot}
                  style={{ background: exp.color, boxShadow: `0 0 16px ${exp.color}60` }}
                />
                {i < experiences.length - 1 && <div className={styles.line} />}
              </div>

              {/* Card */}
              <div className={`card ${styles.card}`}>
                <div className={styles.cardTop}>
                  <div
                    className={styles.logo}
                    style={{ background: `${exp.color}20`, border: `1px solid ${exp.color}40`, color: exp.color }}
                  >
                    {exp.logo}
                  </div>
                  <div className={styles.meta}>
                    <h3 className={styles.company}>{exp.company}</h3>
                    <p className={styles.role}>{exp.role}</p>
                  </div>
                  <div className={styles.duration}>
                    <span className={styles.durationBadge}>{exp.duration}</span>
                    <span className={styles.location}>{exp.location}</span>
                  </div>
                </div>

                <ul className={styles.points}>
                  {exp.points.map((p, j) => (
                    <li key={j} className={styles.point}>
                      <span className={styles.pointDot} style={{ background: exp.color }} />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className={styles.tags}>
                  {exp.tags.map(t => (
                    <span key={t} className="tag tag-violet">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
