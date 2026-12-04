import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { Info, X } from 'lucide-react'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Journey from './components/Journey'
import DevActivity from './components/DevActivity'
import Contact from './components/Contact'
import Footer from './components/Footer'

const UniverseScene = lazy(() => import('./components/Scene'))

export default function App() {
  const [toast, setToast] = useState('')
  const timerRef = useRef(null)

  const handleNotify = useCallback((message) => {
    setToast(message)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setToast('')
    }, 4500)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />

        <Suspense
          fallback={
            <div className="scene-fallback" aria-hidden="true">
              <div className="scene-fallback-orb orb-blue" />
              <div className="scene-fallback-orb orb-violet" />
            </div>
          }
        >
          <UniverseScene />
        </Suspense>

        <div className="universe-vignette" aria-hidden="true" />

        <Navbar />

        <main id="main-content" tabIndex={-1}>
          <Hero onNotify={handleNotify} />
          <About />
          <Projects onNotify={handleNotify} />
          <TechStack />
          <Journey />
          <DevActivity />
          <Contact onNotify={handleNotify} />
        </main>

        <Footer onNotify={handleNotify} />

        <div className="toast-region" role="status" aria-live="polite">
          <AnimatePresence>
            {toast && (
              <motion.div
                className="toast-banner"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.25 }}
              >
                <Info size={16} aria-hidden="true" />
                <span>{toast}</span>
                <button
                  type="button"
                  className="toast-close"
                  onClick={() => setToast('')}
                  aria-label="Dismiss notification"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  )
}
