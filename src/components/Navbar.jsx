import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className={`navbar-shell ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        <a className="brand" href="#home" aria-label="Vihaan Chhabra — Back to top">
          <span className="brand-mark"><svg viewBox="0 0 48 34" width="46" fill="currentColor" aria-hidden="true"><path d="M0 3h8l9 19L26 3h8L20 32h-6zM36 3h12l-3 7H33zM26 25h19l-3 7H23z"/></svg></span>
          <span className="brand-name">
            Digital Core
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          <ul className="nav-list">
            {NAV_ITEMS.filter(item => item.id !== "contact").map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a className="nav-cta" href="#contact">
            Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        aria-label="Mobile"
        className={`nav-mobile ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <ul className="nav-mobile-list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`nav-mobile-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
