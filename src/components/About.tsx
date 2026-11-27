import { Code2, BarChart3, BrainCircuit, Rocket } from 'lucide-react'

const highlights = [
  {
    Icon: Code2,
    title: 'Python & OOP',
    desc: 'Structured programming, file handling, and backend logic with Python and Java.',
  },
  {
    Icon: BarChart3,
    title: 'Data Analytics',
    desc: 'Cleaning & exploring real-world datasets using Pandas, NumPy, Matplotlib, and SQL.',
  },
  {
    Icon: BrainCircuit,
    title: 'AI & ML Stream',
    desc: '5th-semester B.E. CSE (AI & ML) undergraduate with an NPTEL NLP Elite certificate.',
  },
  {
    Icon: Rocket,
    title: 'Practical Builder',
    desc: 'Database-driven Streamlit apps, IEEE paper presentation, and 3 hackathons incl. SIH.',
  },
]

const infoItems = [
  { label: 'Degree', value: 'B.E. Computer Science & Engineering (AI & ML)' },
  { label: 'Institution', value: 'Mahendra Institute of Technology, Namakkal' },
  { label: 'Academic', value: '5th Semester · CGPA: 8.15 · Expected Graduation: 2028' },
  { label: 'Location', value: 'Hosur, Tamil Nadu, India' },
  { label: 'Availability', value: 'Open to Python & Data Analytics Internships' },
]

export default function About() {
  return (
    <section id="about" className="about-section" aria-label="About Ravi A.">
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="reveal">
          <div className="section-label">About Me</div>
          <h2 className="section-title">
            Turning Raw Data into
            <br />
            <span style={{ color: 'var(--accent-gold)' }}>Clear, Useful Insights</span>
          </h2>
        </div>

        <div className="about-grid" style={{ marginTop: '4rem' }}>
          <div>
            <div className="about-text-block reveal">
              <p>
                I'm <strong>Ravi A.</strong>, a third-year (5th semester) B.E. Computer Science and Engineering
                undergraduate specializing in <strong>Artificial Intelligence &amp; Machine Learning</strong> at
                Mahendra Institute of Technology, Namakkal (CGPA: 8.15).
              </p>
              <p>
                My focus sits at the intersection of <strong>Python development</strong>,{' '}
                <strong>SQL databases</strong>, and <strong>data analytics</strong>. Using Pandas, NumPy, and
                Matplotlib, I've cleaned and explored real-world healthcare datasets spanning 100,000+ hospital
                encounters, and built a MySQL-backed Streamlit application for managing employee records.
              </p>
              <p>
                Outside coursework, I completed a structured 30-day Python internship at SyntecxHub, earned an
                NPTEL Natural Language Processing Elite certificate, presented a research paper at an IEEE
                Conference, and participated in 3 hackathons including Smart India Hackathon (SIH).
              </p>
            </div>

            <div className="about-highlights reveal" style={{ transitionDelay: '0.15s' }}>
              {highlights.map(({ Icon, title, desc }, i) => (
                <div key={i} className="about-highlight-card">
                  <div className="about-highlight-icon" aria-hidden="true">
                    <Icon size={22} color="var(--accent-gold)" strokeWidth={1.75} />
                  </div>
                  <div className="about-highlight-title">{title}</div>
                  <div className="about-highlight-desc">{desc}</div>
                </div>
              ))}
            </div>

            <div className="about-info-list reveal" style={{ transitionDelay: '0.25s' }}>
              {infoItems.map((item, i) => (
                <div key={i} className="about-info-item">
                  <span className="about-info-label">{item.label}</span>
                  <span className="about-info-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-image-side reveal-right">
            <div className="about-image-wrapper">
              <img
                src="/assets/ravi-profile.jpg"
                alt="Ravi A. seated with a laptop"
                loading="lazy"
              />
              <div className="about-image-caption">
                <div className="name">Ravi A.</div>
                <div className="title">B.E. CSE (AI &amp; ML) · Hosur, Tamil Nadu</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
