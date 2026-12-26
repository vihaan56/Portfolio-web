import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function Footer({ onNotify }) {
  const year = new Date().getFullYear()

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <a className="brand" href="#home" aria-label="Vihaan Chhabra — Back to top">
            <span className="brand-mark">{PROFILE.shortInitials}</span>
            <span className="brand-name">
              VIHAAN<span className="brand-muted">CHHABRA</span>
            </span>
          </a>
          <p className="footer-tagline">{PROFILE.footerTagline}</p>
        </div>

        <nav className="footer-links" aria-label="Footer social and contact">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {PROFILE.linkedinUrl && (
          <button
            type="button"
            className="footer-link"
            onClick={() => {
              if (PROFILE.linkedinUrl) {
                window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer')
              } else {
                onNotify?.(
                  'LinkedIn URL is a placeholder — update linkedinUrl in src/data/portfolio.js.'
                )
              }
            }}
          >
            <Linkedin size={15} aria-hidden="true" />
            <span>LinkedIn</span>
          </button>
          )}

          {PROFILE.emailPlaceholder && (
          <button
            type="button"
            className="footer-link"
            onClick={() => {
              if (PROFILE.emailPlaceholder) {
                window.location.href = `mailto:${PROFILE.emailPlaceholder}`
              } else {
                onNotify?.(
                  `Email is a placeholder (${PROFILE.emailPlaceholderDisplay}) — update emailPlaceholder in src/data/portfolio.js.`
                )
              }
            }}
          >
            <Mail size={15} aria-hidden="true" />
            <span>Email</span>
          </button>
          )}
        </nav>

        <div className="footer-right-col">
          <span className="footer-copy">© {year} {PROFILE.name}</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
