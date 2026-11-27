import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    period: '02/2026 – 03/2026',
    company: 'SyntecxHub',
    role: 'Python Programming Intern',
    duration: '30 Days',
    description:
      'Completed a structured 30-day Python online internship covering core Python, object-oriented programming (OOP), and scripting.',
    responsibilities: [
      'Developed Python programs for data manipulation, file handling, and problem-solving tasks',
      'Applied core Python, OOP principles, and structured scripting practices',
      'Received official certification upon successful completion of the program',
    ],
    tech: ['Python', 'OOP', 'Scripting', 'File Handling', 'Data Manipulation'],
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="experience" className="experience-section" aria-label="Experience and Education">
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="reveal">
          <div className="section-label">Experience &amp; Education</div>
          <h2 className="section-title">
            Academic &amp; <br />
            <span style={{ color: 'var(--accent-gold)' }}>Practical Journey</span>
          </h2>
        </div>

        <div className="timeline">
          <div className="timeline-progress-line" aria-hidden="true" />

          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="timeline-dot" aria-hidden="true" />

              <div className="timeline-period" aria-label={`Period: ${exp.period}`}>
                {exp.period} · {exp.duration}
              </div>

              <h3 className="timeline-company">{exp.company}</h3>
              <div className="timeline-role">{exp.role}</div>

              <p className="timeline-desc">{exp.description}</p>

              <ul style={{ listStyle: 'none', marginBottom: '1rem' }} aria-label="Responsibilities">
                {exp.responsibilities.map((r, j) => (
                  <li
                    key={j}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.45rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.6rem',
                    }}
                  >
                    <span style={{ color: 'var(--accent-gold)', flexShrink: 0 }}>→</span>
                    {r}
                  </li>
                ))}
              </ul>

              <div className="timeline-tags" aria-label="Technologies used">
                {exp.tech.map((t, j) => (
                  <span key={j} className="timeline-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Education entry */}
          <div className="timeline-item reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="timeline-dot" style={{ background: 'var(--text-muted)' }} aria-hidden="true" />

            <div className="timeline-period">2024 – 2028 · 5th Semester · CGPA: 8.15</div>
            <h3 className="timeline-company">Mahendra Institute of Technology, Namakkal</h3>
            <div className="timeline-role">
              Bachelor of Engineering — Computer Science &amp; Engineering (Artificial Intelligence &amp; Machine Learning)
            </div>
            <p className="timeline-desc">
              Currently in the 5th semester with a CGPA of 8.15 (expected graduation: 2028). Building strong
              foundations in Python, SQL, Java, DBMS, data analytics, and AI &amp; ML systems.
            </p>
            <div className="timeline-tags">
              {['Python', 'SQL', 'Java', 'DBMS', 'Data Analytics', 'AI & ML'].map((t, j) => (
                <span key={j} className="timeline-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
