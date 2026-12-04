import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'

export default function Preloader() {
  const reducedMotion = useReducedMotionSafe()
  const [visible, setVisible] = useState(!reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false)
      return undefined
    }
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 850)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-core"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="preloader-ring" />
            <span className="preloader-initials">VC</span>
            <span className="preloader-caption">INITIALIZING DIGITAL UNIVERSE</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
