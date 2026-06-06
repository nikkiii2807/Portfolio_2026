'use client'
import styles from './Publications.module.css'

const publications = [
  {
    title: 'X-Tutor: Explainable Multi-Modal AI Teaching Assistant',
    journal: 'International Conference on ICT for Sustainable Development (ICT4SD 2026)',
    year: '2026',
    type: 'Springer · DOI Pending',
    color: '#f59e0b',
    desc: 'Designed X-Tutor, a multimodal AI tutoring platform that interprets handwritten notes and diagrams to deliver personalized, explainable feedback. Integrated vision-language models and retrieval-augmented generation to adapt explanation complexity. Mitigates the AI black-box effect by providing transparent, step-by-step reasoning for students.',
    tags: ['Multi-Modal AI', 'Explainable AI', 'RAG', 'Vision-Language Models'],
    url: '#',
  },
  {
    title: 'BLEED-Vision: Blood Loss Estimation via Enhanced Deep Learning and HSV Vision',
    journal: 'Advances in Data-driven Computing and Intelligent Systems (ADCIS 2025)',
    year: '2025',
    type: 'Springer · DOI Pending',
    color: '#ec4899',
    desc: 'Engineered computer vision system leveraging deep learning and HSV color space analysis for accurate blood loss estimation in medical emergency scenarios, improving clinical decision-making.',
    tags: ['Computer Vision', 'Medical AI', 'OpenCV', 'Deep Learning', 'HSV'],
    url: '#',
  },
  {
    title: 'Advancing Educational Inclusion: Integrating Indian Sign Language with Spoken Language through LSTM Neural Networks',
    journal: 'International Conference on ICT for Sustainable Development (ICT4SD 2025)',
    year: '2025',
    type: 'Springer',
    color: '#06b6d4',
    desc: 'Designed LSTM-based neural architecture for real-time Indian Sign Language recognition and translation, bridging communication gap for deaf community with 90%+ accuracy.',
    tags: ['LSTM', 'Sign Language', 'NLP', 'Springer', 'Deep Learning'],
    url: 'https://link.springer.com/chapter/10.1007/978-3-032-06691-6_31',
  },
  {
    title: 'Enhancing Mental Health Disorder Detection: A Hybrid Classifier System Using Soft Voting and Ensemble Methods',
    journal: 'International Journal For Multidisciplinary Research',
    year: '2024',
    type: 'Journal',
    color: '#7c3aed',
    desc: 'Developed ensemble learning approach combining multiple classifiers with soft voting mechanism to improve mental health disorder detection accuracy and reliability.',
    tags: ['Ensemble Learning', 'Mental Health AI', 'Soft Voting', 'Machine Learning'],
    url: 'https://www.ijfmr.com/research-paper.php?id=35963',
  },
]

export default function Publications() {
  return (
    <section id="publications" className={styles.publications}>
      <div className={styles.orbLeft} />
      <div className="container">
        <div className="section-header">
          <div className="section-badge">📝 Research</div>
          <h2 className="section-title">Publications</h2>
          <p className="section-subtitle">
            Peer-reviewed research published in IEEE conferences and international journals.
          </p>
        </div>

        <div className={styles.list}>
          {publications.map((pub, i) => (
            <div key={i} className={`card ${styles.pubCard}`} style={{ '--pub-color': pub.color } as React.CSSProperties}>
              <div className={styles.pubLeft}>
                <div className={styles.pubNumber} style={{ color: pub.color, borderColor: `${pub.color}40` }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>

              <div className={styles.pubContent}>
                <div className={styles.pubMeta}>
                  <span className={styles.pubType} style={{ color: pub.color, background: `${pub.color}15`, borderColor: `${pub.color}30` }}>
                    {pub.type}
                  </span>
                  <span className={styles.pubYear}>{pub.year}</span>
                </div>

                <h3 className={styles.pubTitle}>{pub.title}</h3>
                <p className={styles.pubJournal}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                  {pub.journal}
                </p>
                <p className={styles.pubDesc}>{pub.desc}</p>

                <div className={styles.pubFooter}>
                  <div className={styles.pubTags}>
                    {pub.tags.map(t => (
                      <span key={t} className="tag tag-violet" style={{ marginRight: 0 }}>{t}</span>
                    ))}
                  </div>
                  <a href={pub.url} className="btn-outline btn" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                    Read Paper ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
