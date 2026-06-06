'use client'
import styles from './Skills.module.css'

const skillCategories = [
  {
    title: 'Languages',
    icon: '💻',
    color: '#7c3aed',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'TypeScript', level: 82 },
      { name: 'Java', level: 70 },
      { name: 'SQL', level: 80 },
      { name: 'C', level: 65 },
    ],
  },
  {
    title: 'AI / ML',
    icon: '🧠',
    color: '#ec4899',
    skills: [
      { name: 'TensorFlow', level: 90 },
      { name: 'PyTorch', level: 85 },
      { name: 'Keras', level: 90 },
      { name: 'Scikit-learn', level: 88 },
      { name: 'OpenCV', level: 85 },
      { name: 'LSTM / NLP', level: 82 },
    ],
  },
  {
    title: 'Web Technologies',
    icon: '🌐',
    color: '#06b6d4',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 88 },
      { name: 'Node.js', level: 82 },
      { name: 'FastAPI', level: 80 },
      { name: 'Express.js', level: 78 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    title: 'Data Science',
    icon: '📊',
    color: '#10b981',
    skills: [
      { name: 'NumPy / Pandas', level: 92 },
      { name: 'Matplotlib', level: 85 },
      { name: 'Seaborn', level: 82 },
      { name: 'Statistical Analysis', level: 80 },
      { name: 'RAG / Vector DBs', level: 78 },
    ],
  },
  {
    title: 'Databases & Tools',
    icon: '🗃️',
    color: '#f59e0b',
    skills: [
      { name: 'MongoDB', level: 82 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL', level: 78 },
      { name: 'Supabase', level: 85 },
      { name: 'Git / GitHub', level: 90 },
      { name: 'Postman', level: 85 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">⚙️ Skills</div>
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-subtitle">
            A broad technical foundation across AI, full-stack development, and data science.
          </p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((cat) => (
            <div key={cat.title} className={`card ${styles.catCard}`} style={{ '--cat-color': cat.color } as React.CSSProperties}>
              <div className={styles.catHeader}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <h3 className={styles.catTitle} style={{ color: cat.color }}>{cat.title}</h3>
              </div>
              <div className={styles.skillList}>
                {cat.skills.map(skill => (
                  <div key={skill.name} className={styles.skill}>
                    <div className={styles.skillTop}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillLevel} style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className={styles.bar}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${cat.color}, ${cat.color}99)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
