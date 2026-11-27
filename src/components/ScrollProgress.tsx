interface ScrollProgressProps {
  scrollY: number
}

export default function ScrollProgress({ scrollY }: ScrollProgressProps) {
  const docHeight = typeof document !== 'undefined'
    ? document.documentElement.scrollHeight - window.innerHeight
    : 1
  const progress = docHeight > 0 ? scrollY / docHeight : 0

  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${progress})` }}
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    />
  )
}
