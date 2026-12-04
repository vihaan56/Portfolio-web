import { motion } from 'framer-motion'
import { GraduationCap, Sparkles, Compass, Award } from 'lucide-react'
import { ABOUT_COPY, PROFILE } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section className="section-pad about-section" id="about" aria-labelledby="about-heading">
      <SectionHeading
        number="01"
        eyebrow="ABOUT ME"
        title={
          <span id="about-heading">
            Engineering intelligence.
            <br />
            <span className="gradient-text">Crafting real products.</span>
          </span>
        }
      />

      <div className="about-grid">
        <motion.div
          className="glass-card about-narrative"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="card-kicker">
            <Sparkles size={15} aria-hidden="true" />
            <span>PROFILE &amp; FOCUS</span>
          </div>

          <div className="about-paragraphs">
            {ABOUT_COPY.paragraphs.map((text, index) => (
              <p key={index} className={index === 0 ? 'about-lead-text' : 'about-body-text'}>
                {text}
              </p>
            ))}
          </div>

          <div className="interests-block">
            <div className="interests-header">
              <Compass size={15} aria-hidden="true" />
              <span>DEVELOPER INTERESTS</span>
            </div>
            <ul className="interests-list">
              {ABOUT_COPY.interests.map((interest) => (
                <li key={interest} className="interest-chip">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="about-right-col">
          <motion.div
            className="glass-card education-spotlight"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="edu-header">
              <div className="edu-icon-box" aria-hidden="true">
                <GraduationCap size={22} />
              </div>
              <div>
                <span className="card-micro-label">EDUCATION</span>
                <h3>{PROFILE.education.degree}</h3>
                <p className="edu-org">{PROFILE.education.institution}</p>
              </div>
            </div>

            <div className="edu-meta-strip">
              <div className="edu-pill">
                <Award size={14} aria-hidden="true" />
                <span>CGPA: {PROFILE.education.cgpa}</span>
              </div>
              <div className="edu-pill">
                <span>Expected Graduation: {PROFILE.education.graduationYear}</span>
              </div>
            </div>
          </motion.div>

          <div className="stats-grid">
            {ABOUT_COPY.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="glass-card stat-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.06 * idx }}
              >
                <strong className="stat-value">{stat.value}</strong>
                <span className="stat-label">{stat.label}</span>
                <small className="stat-detail">{stat.detail}</small>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
