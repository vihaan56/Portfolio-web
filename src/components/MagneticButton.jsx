import { useRef, useState } from 'react'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'

export default function MagneticButton({ children, className = '', strength = 0.24 }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotionSafe()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength
    setOffset({ x, y })
  }

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion ? undefined : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      {children}
    </div>
  )
}
