export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-left">
        © {year} Ravi A. All rights reserved.
      </div>
      <div className="footer-right">
        Built with <span className="footer-heart" aria-label="love">♥</span> using React + Vite
      </div>
    </footer>
  )
}
