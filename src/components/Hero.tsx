import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Download } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const primaryBtnRef = useMagnetic<HTMLAnchorElement>(0.25)
  const secondaryBtnRef = useMagnetic<HTMLAnchorElement>(0.25)

  // GSAP entrance + scroll parallax + animated counters
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          '.hero-eyebrow, .hero-name-inner, .hero-role-item, .btn-primary, .btn-secondary, .hero-stats, .hero-scroll-indicator, .hero-image-container',
          { opacity: 1, y: 0, x: 0 }
        )
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.45 })
        .to(
          '.hero-name-inner',
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power4.out' },
          '-=0.3'
        )
        .to(
          '.hero-image-container',
          { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out' },
          '-=0.65'
        )
        .to(
          '.hero-role-item',
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.08 },
          '-=0.45'
        )
        .to(
          '.hero-cta-group .btn-primary, .hero-cta-group .btn-secondary',
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 },
          '-=0.3'
        )
        .to('.hero-stats', { opacity: 1, y: 0, duration: 0.4 }, '-=0.25')
        .to('.hero-scroll-indicator', { opacity: 1, duration: 0.4 }, '-=0.25')

      // Animated stat counters — scroll-triggered
      const cgpaEl = document.querySelector('.stat-cgpa') as HTMLElement | null
      const recordsEl = document.querySelector('.stat-records') as HTMLElement | null
      const daysEl = document.querySelector('.stat-days') as HTMLElement | null

      if (cgpaEl) {
        ScrollTrigger.create({
          trigger: '.hero-stats',
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to({ val: 0 }, {
              val: 8.15,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: function () {
                cgpaEl.textContent = (this.targets()[0] as { val: number }).val.toFixed(2)
              },
            })
          },
        })
      }
      if (recordsEl) {
        ScrollTrigger.create({
          trigger: '.hero-stats',
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to({ val: 0 }, {
              val: 100,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: function () {
                recordsEl.textContent = Math.round((this.targets()[0] as { val: number }).val) + 'K'
              },
            })
          },
        })
      }
      if (daysEl) {
        ScrollTrigger.create({
          trigger: '.hero-stats',
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to({ val: 0 }, {
              val: 30,
              duration: 1.2,
              ease: 'power2.out',
              onUpdate: function () {
                daysEl.textContent = Math.round((this.targets()[0] as { val: number }).val).toString()
              },
            })
          },
        })
      }

      // ScrollTrigger parallax for background typography and image
      gsap.to('.hero-bg-text', {
        y: 140,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-image-container', {
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Lightweight interactive ambient stipple particles + mouse parallax
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas || prefersReduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    const mouse = { x: width / 2, y: height / 2, active: false }

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.5,
      alpha: Math.random() * 0.35 + 0.1,
    }))

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true

      const bgText = document.querySelector('.hero-bg-text') as HTMLElement | null
      if (bgText) {
        const dx = (e.clientX / width - 0.5) * 24
        bgText.style.marginLeft = `${dx}px`
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        if (mouse.active) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.hypot(dx, dy)
          if (dist < 140 && dist > 1) {
            p.x -= (dx / dist) * 0.45
            p.y -= (dy / dist) * 0.45
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(232, 201, 122, ${p.alpha})`
        ctx.fill()
      }
      animId = requestAnimationFrame(render)
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    animId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef} aria-label="Hero section">
      <canvas ref={canvasRef} className="hero-particles-canvas" aria-hidden="true" />
      <div className="hero-bg-text" aria-hidden="true">RAVI</div>

      {/* Left content */}
      <div className="hero-content">
        <div className="hero-eyebrow">
          Open to Python &amp; Data Analytics Internships
        </div>

        <h1 className="hero-name film-title">
          <span className="hero-name-line">
            <span className="hero-name-inner">RAVI&nbsp;</span>
          </span>
          <span className="hero-name-line">
            <span className="hero-name-inner" style={{ color: 'var(--accent-gold)' }}>
              A.
            </span>
          </span>
        </h1>

        <div className="hero-roles" role="list">
          {[
            'Python Developer',
            'Data Analytics Enthusiast',
            'AI & ML Undergraduate',
          ].map((role, i) => (
            <div key={i} className="hero-role-item" role="listitem">
              <span className="dot" aria-hidden="true" />
              {role}
            </div>
          ))}
        </div>

        <div className="hero-cta-group">
          <a
            ref={primaryBtnRef}
            href="#projects"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            aria-label="Explore my work"
          >
            Explore My Work
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <a
            ref={secondaryBtnRef}
            href="/assets/RAVI_Resume.pdf"
            download="Ravi_A_Resume.pdf"
            className="btn-secondary"
            aria-label="Download Resume PDF"
          >
            Download Resume
            <Download size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-stats" aria-label="Academic and project highlights">
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span className="stat-cgpa">8.15</span><span>/10</span>
            </div>
            <div className="hero-stat-label">Current CGPA</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span className="stat-records">100K</span><span>+</span>
            </div>
            <div className="hero-stat-label">Records Analyzed</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span className="stat-days">30</span><span>d</span>
            </div>
            <div className="hero-stat-label">Python Internship</div>
          </div>
        </div>
      </div>

      {/* Right image */}
      <div className="hero-image-side">
        <div className="hero-image-container">
          <div className="hero-image-frame">
            <img
              src="/assets/ravi-profile.jpg"
              alt="Ravi A. — Python Developer and AI & ML Undergraduate"
              onLoad={(e) => (e.target as HTMLImageElement).classList.add('loaded')}
              loading="eager"
            />
            <div className="hero-image-overlay" />
          </div>
          <div className="hero-image-border" aria-hidden="true" />
          <div className="hero-image-accent" aria-hidden="true" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator" aria-label="Scroll down">
        <span>Scroll</span>
        <div className="hero-scroll-line" aria-hidden="true" />
      </div>
    </section>
  )
}
