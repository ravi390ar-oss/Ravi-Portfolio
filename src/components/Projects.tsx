import { useState, useEffect, useRef, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Lock, X, Activity, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  problem: string
  tech: string[]
  features: string[]
  github: string | null
  demo: string | null
  featured: boolean
  Icon: typeof Activity
}

const projects: Project[] = [
  {
    id: '01',
    title: 'Healthcare Data Analysis',
    subtitle: 'Pima Indians Diabetes & UCI 130-US Hospitals',
    description:
      'Loaded, cleaned, and analyzed two real-world healthcare datasets (768-record diabetes data and 100,000+ hospital encounters) to uncover patient variable distributions and clinical patterns.',
    problem:
      'Raw healthcare CSVs often arrive headerless, noisy, and high-volume, making it difficult to spot variable relationships without structured cleaning and visual EDA.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    features: [
      'Loaded and cleaned 768-record diabetes data and 100,000+ hospital encounters',
      'Assigned meaningful column headers to headerless CSV datasets',
      'Performed exploratory data analysis (EDA) with Pandas and NumPy to study patient distributions',
      'Created Matplotlib charts to present patterns and findings clearly',
    ],
    github: null,
    demo: null,
    featured: true,
    Icon: Activity,
  },
  {
    id: '02',
    title: 'Employment Database Management System',
    subtitle: 'Python · MySQL · Streamlit Mini Project',
    description:
      'Academic mini project combining a Python backend, MySQL relational database, and interactive Streamlit frontend to search, filter, and manage employee records reliably.',
    problem:
      'Manual or scattered employee record tracking slows down lookups and introduces data inconsistencies without structured SQL queries.',
    tech: ['Python', 'MySQL', 'Streamlit', 'SQL'],
    features: [
      'Built an interactive Streamlit interface connected to a MySQL database',
      'Implemented search and filter functionality across stored employee records',
      'Used structured SQL queries and Python logic for accurate, efficient retrieval',
    ],
    github: null,
    demo: null,
    featured: false,
    Icon: Users,
  },
]

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Subtle parallax on project decorative background element
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const ctx = gsap.context(() => {
      gsap.to('.projects-bg-deco', {
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(max-width: 768px)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateY = ((x / rect.width) - 0.5) * 8
    const rotateX = ((y / rect.height) - 0.5) * -8
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    card.style.setProperty('--mx', `${(x / rect.width) * 100}%`)
    card.style.setProperty('--my', `${(y / rect.height) * 100}%`)
  }

  const handleMouseLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = ''
  }

  return (
    <section ref={sectionRef} id="projects" className="projects-section" aria-label="Projects">
      <div className="projects-bg-deco" aria-hidden="true" />
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="projects-header reveal">
          <div>
            <div className="section-label">Selected Work</div>
            <h2 className="section-title">
              Projects That <br />
              <span style={{ color: 'var(--accent-gold)' }}>Solve Real Problems</span>
            </h2>
          </div>
          <a
            href="https://github.com/ravi390ar-oss"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ opacity: 1 }}
            aria-label="View GitHub Profile"
          >
            GitHub Profile <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => {
            const Icon = project.Icon
            return (
              <article
                key={project.id}
                className={`project-card ${project.featured ? 'project-card-featured' : ''} reveal`}
                style={{ transitionDelay: `${i * 0.1}s` }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                aria-label={`Project: ${project.title}`}
              >
                <div className="project-spotlight" aria-hidden="true" />

                <div className={`project-card-image ${project.featured ? 'featured-height' : ''}`}>
                  <div className="project-visual" aria-hidden="true">
                    <Icon size={64} strokeWidth={1.25} color="var(--accent-gold)" />
                  </div>
                  <div className="project-number" aria-label={`Project ${project.id}`}>
                    PROJECT {project.id}
                  </div>
                  <div className="project-tech-badges" aria-label="Technologies used">
                    {project.tech.map((t, j) => (
                      <span key={j} className="tech-badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-card-body">
                  <div className="project-subtitle">{project.subtitle}</div>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.description}</p>

                  <ul className="project-features" aria-label="Key features">
                    {project.features.map((f, j) => (
                      <li key={j}>{f}</li>
                    ))}
                  </ul>

                  <div className="project-links">
                    <button
                      type="button"
                      className="project-link-btn project-expand-btn"
                      onClick={() => setSelected(project)}
                      aria-label={`Inspect details for ${project.title}`}
                    >
                      View Case Study <ArrowUpRight size={14} aria-hidden="true" />
                    </button>

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        GitHub <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        className="project-link-btn"
                        style={{ opacity: 0.55, cursor: 'default' }}
                        aria-label="Academic / offline project repository"
                      >
                        <Lock size={12} aria-hidden="true" /> Local / Academic Repo
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      {selected && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} details`}
          onClick={() => setSelected(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>
            <div className="section-label">Project {selected.id}</div>
            <h3 className="project-modal-title">{selected.title}</h3>
            <p className="project-modal-subtitle">{selected.subtitle}</p>

            <div className="project-modal-section">
              <h4>Problem Statement</h4>
              <p>{selected.problem}</p>
            </div>

            <div className="project-modal-section">
              <h4>Implementation &amp; Key Features</h4>
              <ul className="project-features">
                {selected.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal-section">
              <h4>Technologies Used</h4>
              <div className="skill-tags">
                {selected.tech.map((t, idx) => (
                  <span key={idx} className="skill-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
