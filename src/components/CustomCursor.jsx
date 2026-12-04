import { useEffect, useRef, useState } from 'react'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'

export default function CustomCursor() {
  const reducedMotion = useReducedMotionSafe()
  const [enabled, setEnabled] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [visible, setVisible] = useState(false)

  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 })
  const rafRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) {
      setEnabled(false)
      return undefined
    }

    const media = window.matchMedia('(pointer: fine)')
    const check = () => setEnabled(media.matches && window.innerWidth >= 900)
    check()
    media.addEventListener('change', check)
    window.addEventListener('resize', check, { passive: true })

    return () => {
      media.removeEventListener('change', check)
      window.removeEventListener('resize', check)
    }
  }, [reducedMotion])

  useEffect(() => {
    if (!enabled) return undefined

    const onMove = (e) => {
      pos.current.x = e.clientX
      pos.current.y = e.clientY
      if (!visible) setVisible(true)

      const target = e.target
      const isHoverInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [data-interactive="true"]')
      )
      setInteractive(isHoverInteractive)
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      const p = pos.current
      p.rx += (p.x - p.rx) * 0.16
      p.ry += (p.y - p.ry) * 0.16

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0) translate(-50%, -50%)`
      }

      rafRef.current = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [enabled, visible])

  if (!enabled) return null

  return (
    <div
      className={`custom-cursor-layer ${visible ? 'is-visible' : ''} ${
        interactive ? 'is-interactive' : ''
      }`}
      aria-hidden="true"
    >
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  )
}
