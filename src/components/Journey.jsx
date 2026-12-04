import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap, Briefcase, Compass } from 'lucide-react'
import { JOURNEY_ITEMS } from '../data/portfolio'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import SectionHeading from './SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const ICONS = {
  EDUCATION: GraduationCap,
  INTERNSHIP: Briefcase,
  MENTORSHIP: Compass,
}

export default function Journey() {
  const reducedMotion = useReducedMotionSafe()
  const lineRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (reducedMotion || !lineRef.current || !containerRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: true,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section className="section-pad journey-section" id="journey" aria-labelledby="journey-heading">
      <SectionHeading
        number="04"
        eyebrow="EXPERIENCE & EDUCATION"
        title={
          <span id="journey-heading">
            Engineering <span className="gradient-text">Journey.</span>
          </span>
        }
        subtitle="Academic foundation, applied AI/ML internship exposure, and structured mentorship."
      />

      <div className="timeline-container" ref={containerRef}>
        <div className="timeline-rail" aria-hidden="true">
          <div ref={lineRef} className="timeline-rail-progress" />
        </div>

        <ol className="timeline-list">
          {JOURNEY_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.kind] || Briefcase
            return (
              <motion.li
                key={item.id}
                className="timeline-entry"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className={`timeline-node ${item.active ? 'is-active' : ''}`} aria-hidden="true">
                  <Icon size={15} />
                </div>

                <article className="glass-card timeline-card">
                  <div className="timeline-card-top">
                    <span className="timeline-kind">{item.kind}</span>
                    <span className="timeline-meta">{item.meta}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-detail">{item.detail}</p>
                </article>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
