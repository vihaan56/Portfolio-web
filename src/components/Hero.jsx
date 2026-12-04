import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import MagneticButton from './MagneticButton'

export default function Hero({ onNotify }) {
  const reducedMotion = useReducedMotionSafe()
  const [roleIndex, setRoleIndex] = useState(0)
  const [checkingResume, setCheckingResume] = useState(false)

  useEffect(() => {
    if (reducedMotion) return undefined
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.cyclingRoles.length)
    }, 2600)
    return () => window.clearInterval(interval)
  }, [reducedMotion])

  const handleResumeDownload = async () => {
    if (checkingResume) return
    setCheckingResume(true)
    try {
      const response = await fetch(PROFILE.resumeUrl, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''
      if (response.ok && !contentType.includes('text/html')) {
        const link = document.createElement('a')
        link.href = PROFILE.resumeUrl
        link.download = 'Vihaan_Chhabra_Resume.pdf'
        document.body.appendChild(link)
        link.click()
        link.remove()
        onNotify?.('Downloading resume PDF.')
      } else {
        onNotify?.(
          'Resume PDF placeholder: add your real PDF at public/resume.pdf to enable direct downloads.'
        )
      }
    } catch {
      onNotify?.(
        'Resume PDF placeholder: add your real PDF at public/resume.pdf to enable direct downloads.'
      )
    } finally {
      setCheckingResume(false)
    }
  }

  const handleLinkedInPlaceholder = () => {
    if (PROFILE.linkedinUrl) {
      window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer')
      return
    }
    onNotify?.('LinkedIn link is currently a placeholder — update linkedinUrl in src/data/portfolio.js.')
  }

  const currentRole = PROFILE.cyclingRoles[roleIndex]

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>B.TECH CSE (AI &amp; ML) · CLASS OF {PROFILE.education.graduationYear}</span>
          </div>

          <div className="hero-role-row" aria-live="polite">
            <Sparkles size={14} className="hero-role-icon" aria-hidden="true" />
            <div className="hero-role-rotator">
              {reducedMotion ? (
                <span className="hero-role-text">{PROFILE.cyclingRoles.join(' · ')}</span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    className="hero-role-text"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          <h1 id="hero-title" className="hero-title">
            VIHAAN
            <br />
            <span className="hero-title-accent">CHHABRA</span>
          </h1>

          <p className="hero-subtitle">{PROFILE.headlineSubtitle}</p>

          <p className="hero-description">
            Designing and engineering practical full-stack products and AI-powered applications with clean architecture, thoughtful motion, and a builder&apos;s focus.
          </p>

          <div className="hero-actions">
            <MagneticButton>
              <a className="btn-primary" href="#projects">
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleResumeDownload}
                disabled={checkingResume}
              >
                <Download size={16} aria-hidden="true" />
                <span>{checkingResume ? 'CHECKING...' : 'DOWNLOAD RESUME'}</span>
              </button>
            </MagneticButton>
          </div>

          <div className="hero-socials-row">
            <div className="hero-socials">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub profile (opens in new tab)"
              >
                <Github size={18} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={handleLinkedInPlaceholder}
                className="social-icon-btn"
                aria-label="LinkedIn profile placeholder"
              >
                <Linkedin size={18} aria-hidden="true" />
                <span>LinkedIn (Placeholder)</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="hero-stage-hud" aria-hidden="true">
          <div className="hud-card hud-top">
            <span className="hud-label">CORE ARCHITECTURE</span>
            <strong>INTERACTIVE 3D UNIVERSE</strong>
          </div>
          <div className="hud-card hud-bottom">
            <span className="hud-label">FOCUS AREAS</span>
            <strong>FULL-STACK · AI / ML · DSA</strong>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll down to About section">
        <span className="scroll-cue-line" aria-hidden="true" />
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} aria-hidden="true" />
      </a>
    </section>
  )
}
