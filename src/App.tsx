import { useEffect, useState, useRef, useCallback } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import GitHub from './components/GitHub'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [loading, setLoading] = useState(true)
  const [scrollY, setScrollY] = useState(0)
  const mainRef = useRef<HTMLDivElement>(null)

  const handleLoaderComplete = useCallback(() => {
    setLoading(false)
  }, [])

  // Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (loading) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      const onScroll = () => setScrollY(window.scrollY)
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', (e: { scroll: number }) => {
      setScrollY(e.scroll)
      ScrollTrigger.update()
    })

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [loading])

  // Intersection observer for reveal animations + section dividers
  useEffect(() => {
    if (loading) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    revealElements.forEach((el) => observer.observe(el))

    // Section divider line-draw observer
    const dividerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('divider-visible')
          }
        })
      },
      { threshold: 0.05 }
    )
    const dividerSections = document.querySelectorAll(
      '.about-section, .skills-section, .projects-section, .experience-section, .certifications-section, .github-section, .contact-section'
    )
    dividerSections.forEach((el) => dividerObserver.observe(el))

    return () => {
      observer.disconnect()
      dividerObserver.disconnect()
    }
  }, [loading])

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <CustomCursor />
      <ScrollProgress scrollY={scrollY} />

      {loading && <Loader onComplete={handleLoaderComplete} />}

      {!loading && (
        <div ref={mainRef}>
          <Navigation scrollY={scrollY} />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <GitHub />
            <Contact />
          </main>
          <Footer />
          <BackToTop scrollY={scrollY} />
        </div>
      )}
    </>
  )
}

export default App
