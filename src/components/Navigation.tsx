import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Download } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

interface NavProps {
  scrollY: number
}

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#certifications', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
]

export default function Navigation({ scrollY }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.25)
  const navRef = useRef<HTMLElement>(null)

  // Nav entrance animation on mount
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav-logo, .nav-link, .nav-cta',
        { y: -18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out', delay: 0.1 }
      )
    }, navRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const handleScroll = () => {
      let current = ''
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 140 && rect.bottom >= 140) {
          current = section.id
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleLinkClick = (href: string) => {
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav ref={navRef} className={`nav-container ${scrollY > 60 ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          Ravi<span>.</span>A
        </a>

        <ul className="nav-links" role="list">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.href)
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            ref={ctaRef}
            href="/assets/RAVI_Resume.pdf"
            download="Ravi_A_Resume.pdf"
            className="nav-cta"
            aria-label="Download Resume PDF"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
          >
            Resume <Download size={14} aria-hidden="true" />
          </a>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        style={{ visibility: menuOpen ? 'visible' : 'hidden' }}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick(link.href)
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/assets/RAVI_Resume.pdf"
          download="Ravi_A_Resume.pdf"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
        >
          Download Resume <Download size={15} aria-hidden="true" />
        </a>
      </div>
    </>
  )
}
