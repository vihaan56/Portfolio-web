import { useEffect, useRef, useState } from 'react'
import Chapter from './Chapter'
import { Github, X, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'


import ProjectPreview from './ProjectPreview'

export default function Projects({ onNotify, index, select }) {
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

  const project = PROJECTS[index]
  return (
    <Chapter id="projects" number="02" title="Project archive" action={()=>setSelectedProject(project)} label="Inspect project">
      <div className="archive-dial" aria-label="Choose a project">
        {PROJECTS.map((entry,i)=><button key={entry.id} aria-label={entry.title}
          aria-pressed={i===index} onClick={()=>select(i)}>{entry.number}</button>)}
      </div>
      <div className="signal-copy" key={index} aria-live="polite">
        <h3>{project.title.toLowerCase().replace(/^ai /,'AI ')}<span>.</span></h3>
        <p>{project.description}</p>
        <div className="engraving">{project.technologies.join('  /  ')}</div>
      </div>
      <button className="action-line" onClick={()=>setSelectedProject(project)}>
        Explore project <ArrowUpRight size={18}/>
      </button>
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
          {selectedProject.githubUrl && (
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
                  {selectedProject.githubUrl ? 'View Repository' : 'GitHub Repo'}
                </span>
              </button>
          )}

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
    </Chapter>
  )
}
