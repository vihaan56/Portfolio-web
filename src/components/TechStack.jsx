import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Layout, Server, BrainCircuit, Wrench } from 'lucide-react'
import { TECH_CATEGORIES } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  aiml: BrainCircuit,
  tools: Wrench,
}

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <section className="section-pad skills-section" id="skills" aria-labelledby="skills-heading">
      <SectionHeading
        number="03"
        eyebrow="TECHNICAL ECOSYSTEM"
        title={
          <span id="skills-heading">
            Technology <span className="gradient-text">Constellation.</span>
          </span>
        }
        subtitle="Core languages, web frameworks, AI/ML libraries, and engineering tools across my stack."
      />

      <div className="skills-constellation-bar" role="toolbar" aria-label="Filter technology categories">
        <button
          type="button"
          className={`filter-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
          aria-pressed={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
        >
          All Categories
        </button>
        {TECH_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`filter-pill ${selectedCategory === category.id ? 'is-active' : ''}`}
            aria-pressed={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.title}
          </button>
        ))}
      </div>

      <div className="skills-categories-grid">
        {visibleCategories.map((category, idx) => {
          const IconComponent = CATEGORY_ICONS[category.id] || Code2
          return (
            <motion.div
              key={category.id}
              className={`glass-card skill-category-card accent-${category.accent}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className="skill-cat-header">
                <div className="skill-cat-icon" aria-hidden="true">
                  <IconComponent size={20} />
                </div>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>
              </div>

              <ul className="skill-chips-grid">
                {category.items.map((item) => (
                  <li key={`${category.id}-${item.name}`} className="skill-node">
                    <span className="skill-node-dot" aria-hidden="true" />
                    <div className="skill-node-copy">
                      <strong>{item.name}</strong>
                      <small>{item.tag}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
