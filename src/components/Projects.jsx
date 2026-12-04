import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Info, X, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'
import SectionHeading from './SectionHeading'
import ProjectPreview from './ProjectPreview'

function TiltProjectCard({ project, index, onOpenDetail, onNotify }) {
  const reducedMotion = useReducedMotionSafe()
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  const handleGitHubClick = () => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
      return
    }
    onNotify?.(
      `Repository link for ${project.title} is a placeholder — add the exact GitHub repo URL in src/data/portfolio.js.`
    )
  }

  return (
    <motion.article
      ref={cardRef}
      className={`glass-card project-card accent-${project.accent}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        '--glow-x': `${tilt.gx}%`,
        '--glow-y': `${tilt.gy}%`,
      }}
    >
      <div className="project-card-sheen" aria-hidden="true" />

      <div className="project-card-header">
        <span className="project-index">{project.number} / 04</span>
        <span className="project-category">{project.category}</span>
      </div>

      <ProjectPreview projectId={project.id} />

      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <ul className="tech-badge-list" aria-label={`Technologies used in ${project.title}`}>
          {project.technologies.map((tech) => (
            <li key={tech} className="tech-badge">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          <button
            type="button"
            className="btn-card-action"
            onClick={handleGitHubClick}
            aria-label={
              project.githubUrl
                ? `View ${project.title} GitHub repository`
                : `GitHub repository placeholder for ${project.title}`
            }
          >
            <Github size={15} aria-hidden="true" />
            <span>{project.githubUrl ? 'GitHub Repo' : 'Repo (Placeholder)'}</span>
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-card-action is-live"
            >
              <span>Live Demo</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            className="btn-card-detail"
            onClick={() => onOpenDetail(project)}
            aria-label={`View details for ${project.title}`}
          >
            <Info size={15} aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects({ onNotify }) {
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const handleClose = () => {
      dialog.returnValue = ''
      setSelectedProject(null)
    }

    dialog.addEventListener('close', handleClose)

    // Light dismiss fallback for browsers lacking <dialog closedby="any">
    let pressedOutside = false
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    const onPointerDown = (e) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  return (
    <section className="section-pad projects-section" id="projects" aria-labelledby="projects-heading">
      <SectionHeading
        number="02"
        eyebrow="SELECTED WORK"
        title={
          <span id="projects-heading">
            Interactive <span className="gradient-text">Project Showcase.</span>
          </span>
        }
        subtitle="A curated gallery of AI/ML, full-stack MERN, and web development builds focused on practical utility."
      />

      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <TiltProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpenDetail={setSelectedProject}
            onNotify={onNotify}
          />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-modal-title"
        {...{ closedby: 'any' }}
      >
        {selectedProject && (
          <div className="project-dialog-inner">
            <div className="dialog-top">
              <span className="project-category">
                {selectedProject.number} · {selectedProject.category}
              </span>
              <button
                type="button"
                className="dialog-close-btn"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <h1 id="project-modal-title" className="dialog-title">
              {selectedProject.title}
            </h1>

            <p className="dialog-desc">{selectedProject.description}</p>

            <div className="dialog-preview-wrap">
              <ProjectPreview projectId={selectedProject.id} />
            </div>

            <div className="dialog-section">
              <h2>Architecture &amp; Highlights</h2>
              <ul className="dialog-highlights">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dialog-section">
              <h2>Technologies</h2>
              <ul className="tech-badge-list">
                {selectedProject.technologies.map((tech) => (
                  <li key={tech} className="tech-badge">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="dialog-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  if (selectedProject.githubUrl) {
                    window.open(selectedProject.githubUrl, '_blank', 'noopener,noreferrer')
                  } else {
                    onNotify?.(
                      `Repository URL for ${selectedProject.title} is a placeholder in src/data/portfolio.js.`
                    )
                  }
                }}
              >
                <Github size={16} aria-hidden="true" />
                <span>
                  {selectedProject.githubUrl ? 'View Repository' : 'GitHub Repo (Placeholder)'}
                </span>
              </button>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
