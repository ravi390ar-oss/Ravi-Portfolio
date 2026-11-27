import { Award, BookOpen, Code, FileText, Trophy } from 'lucide-react'

const certifications = [
  {
    Icon: Award,
    title: 'Natural Language Processing',
    issuer: 'NPTEL',
    badge: 'Elite Certificate',
    description: 'Earned Elite certification in Natural Language Processing.',
  },
  {
    Icon: Code,
    title: 'Python Certification',
    issuer: 'GeeksforGeeks',
    badge: 'Certified',
    description: 'Verified Python programming certification from GeeksforGeeks.',
  },
  {
    Icon: BookOpen,
    title: 'Java Certification',
    issuer: 'Neo Colab',
    badge: 'Certified',
    description: 'Verified Java programming certification from Neo Colab.',
  },
  {
    Icon: FileText,
    title: 'Research Paper Presentation',
    issuer: 'IEEE Conference',
    badge: 'Research',
    description: 'Presented a research paper at an IEEE Conference.',
  },
  {
    Icon: Trophy,
    title: '3 Hackathons Participation',
    issuer: 'Including Smart India Hackathon (SIH)',
    badge: 'Hackathons',
    description: 'Participated in 3 hackathons, including Smart India Hackathon (SIH).',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="certifications-section" aria-label="Certifications and Achievements">
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="reveal">
          <div className="section-label">Certifications &amp; Research</div>
          <h2 className="section-title">
            Credentials &amp; <br />
            <span style={{ color: 'var(--accent-gold)' }}>Achievements</span>
          </h2>
        </div>

        <div className="certs-grid">
          {certifications.map(({ Icon, title, issuer, badge, description }, i) => (
            <article
              key={i}
              className="cert-card reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              aria-label={`Credential: ${title}`}
            >
              <div className="cert-badge" aria-label={`Status: ${badge}`}>
                {badge}
              </div>
              <div className="cert-icon" aria-hidden="true">
                <Icon size={26} color="var(--accent-gold)" strokeWidth={1.75} />
              </div>
              <h3 className="cert-title">{title}</h3>
              <div className="cert-issuer">{issuer}</div>
              <p
                style={{
                  marginTop: '0.75rem',
                  fontSize: '0.84rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                }}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
