import { useState, useEffect } from 'react'
import { Mail, Check, Copy, Download, ArrowUpRight, MapPin } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState('')
  const resumeBtnRef = useMagnetic<HTMLAnchorElement>(0.25)

  useEffect(() => {
    const updateClock = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }).format(new Date())
        )
      } catch {
        setLocalTime('')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 1000)
    return () => clearInterval(id)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ravi390.ar@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = 'mailto:ravi390.ar@gmail.com'
    }
  }

  return (
    <section id="contact" className="contact-section" aria-label="Contact Ravi A.">
      <div className="bg-radial-accent top-right" aria-hidden="true" />
      <div className="bg-radial-accent bottom-left" aria-hidden="true" />

      <div className="contact-grid">
        <div>
          <div className="reveal">
            <div className="section-label">Get In Touch</div>
            <h2 className="contact-heading">
              Let's Build
              <br />
              Something <span>Together</span>
            </h2>
          </div>

          <p className="contact-text reveal" style={{ transitionDelay: '0.1s' }}>
            I'm actively seeking a Python or Data Analytics internship where I can turn raw data into
            clear, useful insights and contribute to practical software applications. Feel free to reach out
            directly.
          </p>

          <div className="contact-cards reveal" style={{ transitionDelay: '0.2s' }}>
            {/* Email with copy */}
            <button
              type="button"
              className="contact-card contact-card-email"
              onClick={copyEmail}
              aria-label="Copy email address ravi390.ar@gmail.com"
              style={{ width: '100%', textAlign: 'left' }}
            >
              <div className="contact-card-icon" aria-hidden="true">
                <Mail size={19} color="var(--accent-gold)" />
              </div>
              <div>
                <div className="contact-card-label">Email</div>
                <div className="contact-card-value">ravi390.ar@gmail.com</div>
              </div>
              <div className="copy-hint" aria-live="polite" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                {copied ? (
                  <>
                    <Check size={13} /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={13} /> Copy
                  </>
                )}
              </div>
            </button>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ravi-a-0b22183a1"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              aria-label="Connect on LinkedIn"
            >
              <div className="contact-card-icon" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div className="contact-card-label">LinkedIn</div>
                <div className="contact-card-value">linkedin.com/in/ravi-a-0b22183a1</div>
              </div>
              <ArrowUpRight size={16} color="var(--text-muted)" aria-hidden="true" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/ravi390ar-oss"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              aria-label="View GitHub profile"
            >
              <div className="contact-card-icon" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div className="contact-card-label">GitHub</div>
                <div className="contact-card-value">github.com/ravi390ar-oss</div>
              </div>
              <ArrowUpRight size={16} color="var(--text-muted)" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right CTA side */}
        <div className="contact-cta-side reveal-right">
          <div className="contact-availability" aria-label="Availability status">
            <span className="availability-dot" aria-hidden="true" />
            Available for Internships
          </div>

          <div className="contact-location-bar">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={14} color="var(--accent-gold)" aria-hidden="true" /> Hosur, Tamil Nadu
            </span>
            {localTime && <span aria-label="Local time in India">IST · {localTime}</span>}
          </div>

          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1.45,
                marginBottom: '1rem',
              }}
            >
              Turning raw data into
              <br />
              <span style={{ color: 'var(--accent-gold)' }}>clear, useful insights.</span>
            </p>
            <p
              style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
              }}
            >
              Open to Python Development &amp; Data Analytics internship roles (remote or on-site).
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              ref={resumeBtnRef}
              href="/assets/RAVI_Resume.pdf"
              download="Ravi_A_Resume.pdf"
              className="btn-primary"
              style={{ opacity: 1 }}
              aria-label="Download Ravi A. Resume PDF"
            >
              Download Resume <Download size={15} aria-hidden="true" />
            </a>
            <a
              href="mailto:ravi390.ar@gmail.com"
              className="btn-secondary"
              style={{ opacity: 1 }}
              aria-label="Send email to Ravi A."
            >
              Send Email <Mail size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
