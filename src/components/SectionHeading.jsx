import { motion } from 'framer-motion'

export default function SectionHeading({ number, eyebrow, title, subtitle }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="eyebrow">
        <span className="eyebrow-dot" aria-hidden="true" />
        <span>
          {number} / {eyebrow}
        </span>
      </div>
      <h2>{title}</h2>
      {subtitle && <p className="section-intro">{subtitle}</p>}
    </motion.div>
  )
}
