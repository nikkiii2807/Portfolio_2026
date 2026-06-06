'use client'
import { useState } from 'react'
import styles from './Projects.module.css'

const projects = [
  {
    id: 'hands2voices',
    title: 'Hands2Voices',
    tagline: 'Real-time Sign Language Translation System',
    description:
      'An end-to-end LSTM-based neural network system for real-time gesture-to-speech translation with 92% translation accuracy, improving deaf-hearing communication accessibility.',
    longDesc:
      'Built using TensorFlow and MediaPipe for real-time hand landmark detection, paired with an LSTM classifier for gesture recognition and a text-to-speech pipeline for voice output.',
    tags: ['Python', 'TensorFlow', 'LSTM', 'OpenCV', 'MediaPipe', 'React.js'],
    category: 'ml',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4, #10b981)',
    liveUrl: null,
    githubUrl: 'https://github.com/nikkiii2807/Hands2voices',
    highlights: ['92% translation accuracy', 'Real-time inference', 'LSTM architecture', 'MediaPipe landmarks'],
  },
  {
    id: 'x-tutor',
    title: 'X-Tutor',
    tagline: 'Explainable Multimodal AI Learning Platform',
    description:
      'A full-stack multimodal AI EdTech platform with Teacher & Student portals, implementing a Gemini-powered RAG pipeline for contextual Q&A over documents, images, and handwritten notes.',
    longDesc:
      'Features automated PPT generation, lesson plan creation, and diagram generation. Built with React Vite, FastAPI, SQLite, JWT authentication, FAISS vector store, and SentenceTransformers.',
    tags: ['React', 'FastAPI', 'Gemini', 'RAG', 'FAISS', 'SQLite', 'JWT'],
    category: 'fullstack',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)',
    liveUrl: null,
    githubUrl: 'https://github.com/nikkiii2807/X-tutor_sem8',
    highlights: ['RAG pipeline', 'Multimodal Q&A', 'Auto PPT gen', 'Teacher/Student portals'],
  },
  {
    id: 'med-llm',
    title: 'MedLLM',
    tagline: 'Multimodal Clinical Decision Intelligence Platform',
    description:
      'A 4-module clinical decision support system inspired by Med-PaLM, ClinicalBERT, and BioGPT. Combines LLMs, Multimodal Vision, and RAG to summarize EHR data, diagnose cases, and retrieve medical knowledge.',
    longDesc:
      'Features a hybrid architecture integrating: BART-Large-CNN & Llama 3.1 8B for EHR summarization, Med-PaLM reasoning (Llama 70B) for differential diagnosis, FAISS Vector DB + PubMed context for Q&A, and Llama 4 Scout for X-ray visual interpretation. Built with a FastAPI backend and Next.js 14 frontend.',
    tags: ['FastAPI', 'Next.js', 'Groq API', 'Llama 3.1', 'FAISS', 'RAG'],
    category: 'ml',
    color: '#7c3aed',
    gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
    liveUrl: null,
    githubUrl: 'https://github.com/nikkiii2807/MedLLM',
    highlights: ['Med-PaLM reasoning flow', 'BART & Llama EHR summary', 'FAISS & PubMed RAG chat', 'Llama 4 multimodal vision'],
  },
  {
    id: 'visionhub',
    title: 'VisionHub',
    tagline: 'Interactive Computer Vision Learning Platform',
    description:
      'An interactive web-based virtual laboratory for exploring 15+ computer vision algorithms including edge detection, segmentation, morphological operations, and image transformations.',
    longDesc:
      'Created with Python, OpenCV, NumPy, and Flask backend and HTML5/CSS3 frontend. Users can upload images and see real-time algorithm results side-by-side.',
    tags: ['Python', 'OpenCV', 'NumPy', 'Flask', 'JavaScript', 'HTML5/CSS3'],
    category: 'cv',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
    liveUrl: null,
    githubUrl: 'https://github.com/nikkiii2807/CV-LAB',
    highlights: ['15+ CV algorithms', 'Real-time processing', 'Interactive UI', 'Side-by-side comparison'],
  },
  {
    id: 'icu-risk',
    title: 'ICU Risk Analysis',
    tagline: 'XAI-Powered Chest X-Ray Pneumonia Classifier',
    description:
      'A clinical decision-support system that analyzes chest X-rays to classify pneumonia risk and provides explainability via Grad-CAM visualizations, helping ICU clinicians make informed decisions.',
    longDesc:
      'Combined a fine-tuned MobileNet deep learning architecture with Explainable AI (XAI) using Grad-CAM to highlight pathological regions on chest X-rays. The system classifies pneumonia severity and outputs a patient risk score, bridging the gap between black-box AI and clinical transparency.',
    tags: ['MobileNet', 'PyTorch', 'XAI', 'Grad-CAM', 'Computer Vision', 'Flask'],
    category: 'ml',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899, #fbbf24)',
    liveUrl: null,
    githubUrl: null,
    highlights: ['MobileNet architecture', 'Grad-CAM visualizations', 'Pneumonia classification', 'Clinical XAI'],
  },
]

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'ml', label: 'ML & AI' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'cv', label: 'Computer Vision' },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🚀 Projects</div>
          <h2 className="section-title">Things I&apos;ve Built</h2>
          <p className="section-subtitle">
            From production AI platforms to research-grade ML systems — here&apos;s what I&apos;ve shipped.
          </p>
        </div>

        {/* Filter tabs */}
        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f.id}
              className={`${styles.filterBtn} ${activeFilter === f.id ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className={styles.grid}>
          {filtered.map((project) => (
            <div
              key={project.id}
              className={styles.card}
              style={{ '--project-color': project.color } as React.CSSProperties}
            >
              {/* Top gradient bar */}
              <div className={styles.cardBar} style={{ background: project.gradient }} />

              <div className={styles.cardHeader}>
                <div className={styles.cardLinks}>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener" className={styles.iconBtn}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener" className={styles.iconBtn}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.tagline}>{project.tagline}</p>
              <p className={styles.desc}>{project.description}</p>

              {/* Highlights */}
              <div className={styles.highlights}>
                {project.highlights.map(h => (
                  <span key={h} className={styles.highlight}>✓ {h}</span>
                ))}
              </div>

              {/* Tags */}
              <div className={styles.tags}>
                {project.tags.map(t => (
                  <span key={t} className="tag tag-violet">{t}</span>
                ))}
              </div>

              {/* Expand button */}
              <button
                className={styles.expandBtn}
                onClick={() => setExpanded(expanded === project.id ? null : project.id)}
              >
                {expanded === project.id ? '▲ Less details' : '▼ More details'}
              </button>

              {expanded === project.id && (
                <div className={styles.expandedContent}>
                  <p>{project.longDesc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
