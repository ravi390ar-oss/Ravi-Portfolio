import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const overlayRef = useRef<HTMLDivElement>(null)
  const counterObj = useRef({ val: 0 })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setProgress(100)
      const t = setTimeout(onComplete, 200)
      return () => clearTimeout(t)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(overlayRef.current, {
            yPercent: -100,
            duration: 0.75,
            ease: 'power4.inOut',
            onComplete,
          })
        },
      })

      tl.to('.loader-name-char', {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.04,
        ease: 'power3.out',
      })
        .to(
          '.loader-role',
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          '-=0.25'
        )
        .to(
          '.loader-counter',
          {
            opacity: 1,
            duration: 0.25,
          },
          '-=0.25'
        )
        .to(
          counterObj.current,
          {
            val: 100,
            duration: 0.75,
            ease: 'power2.inOut',
            onUpdate: () => {
              setProgress(Math.round(counterObj.current.val))
            },
          },
          '-=0.15'
        )
        .to('.loader-name, .loader-role, .loader-progress-bar, .loader-counter', {
          opacity: 0,
          y: -14,
          duration: 0.28,
          ease: 'power2.in',
        })
    }, overlayRef)

    return () => ctx.revert()
  }, [onComplete])

  const name = 'RAVI A.'

  return (
    <div ref={overlayRef} className="loader-overlay" role="status" aria-label="Loading portfolio">
      <div className="loader-name film-title" aria-label={name}>
        {name.split('').map((char, i) => (
          <span
            key={i}
            className="loader-name-char"
            style={{ width: char === ' ' ? '0.35em' : 'auto' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
      <div className="loader-role" style={{ transform: 'translateY(8px)' }}>
        Python Developer · Data Analytics · AI &amp; ML
      </div>
      <div
        className="loader-progress-bar"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="loader-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="loader-counter">{String(progress).padStart(3, '0')} %</div>
    </div>
  )
}
