import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, BarChart3, Database, Wrench, Globe, Layers } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    Icon: Code2,
    title: 'Programming',
    skills: ['Python', 'SQL', 'Java'],
  },
  {
    Icon: BarChart3,
    title: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Data Cleaning', 'Exploratory Data Analysis (EDA)'],
  },
  {
    Icon: Database,
    title: 'Database',
    skills: ['DBMS', 'MySQL'],
  },
  {
    Icon: Wrench,
    title: 'Frameworks & Tools',
    skills: ['Streamlit', 'Git', 'GitHub', 'VS Code'],
  },
  {
    Icon: Globe,
    title: 'Web Technologies',
    skills: ['HTML', 'CSS'],
  },
  {
    Icon: Layers,
    title: 'Core Concepts',
    skills: ['Object-Oriented Programming', 'CRUD Operations', 'File Handling'],
  },
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      // Stagger skill category cards with GSAP ScrollTrigger batch
      ScrollTrigger.batch('.skill-category', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
            }
          )
        },
      })

      // Skill tags stagger within each visible card
      ScrollTrigger.batch('.skill-tags', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          batch.forEach((tagGroup) => {
            gsap.fromTo(
              tagGroup.querySelectorAll('.skill-tag'),
              { y: 12, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.055,
                ease: 'power2.out',
                delay: 0.15,
              }
            )
          })
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="skills-section" aria-label="Technical Skills">
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="reveal">
          <div className="section-label">Technical Skills</div>
          <h2 className="section-title">
            Tools &amp; Foundations <br />
            <span style={{ color: 'var(--accent-gold)' }}>I Build With</span>
          </h2>
          <p
            style={{
              marginTop: '1rem',
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.75',
              maxWidth: '520px',
            }}
          >
            Core languages, analytics libraries, database systems, and tools applied across academic projects
            and internship work.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map(({ Icon, title, skills }, i) => (
            <div
              key={i}
              className="skill-category"
              style={{ opacity: 0 }}
            >
              <div className="skill-category-icon" aria-hidden="true">
                <Icon size={24} color="var(--accent-gold)" strokeWidth={1.75} />
              </div>
              <h3 className="skill-category-title">{title}</h3>
              <div className="skill-tags" role="list">
                {skills.map((skill, j) => (
                  <span key={j} className="skill-tag" role="listitem" style={{ opacity: 0 }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
