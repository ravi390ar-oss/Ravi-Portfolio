interface BackToTopProps {
  scrollY: number
}

export default function BackToTop({ scrollY }: BackToTopProps) {
  const visible = scrollY > 500

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      ↑
    </button>
  )
}
