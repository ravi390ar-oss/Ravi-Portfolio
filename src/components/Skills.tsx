import { Code2, BarChart3, Database, Wrench, Globe, Layers } from 'lucide-react'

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
  return (
    <section id="skills" className="skills-section" aria-label="Technical Skills">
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
              className="skill-category reveal"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className="skill-category-icon" aria-hidden="true">
                <Icon size={24} color="var(--accent-gold)" strokeWidth={1.75} />
              </div>
              <h3 className="skill-category-title">{title}</h3>
              <div className="skill-tags" role="list">
                {skills.map((skill, j) => (
                  <span key={j} className="skill-tag" role="listitem">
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
