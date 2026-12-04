import { BrainCircuit, Briefcase, Sparkles, UtensilsCrossed } from 'lucide-react'

export default function ProjectPreview({ projectId }) {
  if (projectId === 'ai-resume-analyzer') {
    return (
      <div className="preview-stage preview-violet" aria-hidden="true">
        <div className="preview-grid-bg" />
        <div className="preview-window">
          <div className="preview-win-bar">
            <span />
            <span />
            <span />
            <small>nlp_analyzer.py · Streamlit</small>
          </div>
          <div className="preview-nlp-body">
            <div className="preview-icon-badge">
              <BrainCircuit size={22} />
            </div>
            <div className="preview-bars">
              <div className="p-bar-row">
                <span>NLP Parsing</span>
                <i style={{ width: '88%' }} />
              </div>
              <div className="p-bar-row">
                <span>Keyword Match</span>
                <i style={{ width: '76%' }} />
              </div>
              <div className="p-bar-row">
                <span>ML Scoring</span>
                <i style={{ width: '84%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (projectId === 'job-portal') {
    return (
      <div className="preview-stage preview-blue" aria-hidden="true">
        <div className="preview-grid-bg" />
        <div className="preview-window">
          <div className="preview-win-bar">
            <span />
            <span />
            <span />
            <small>MERN Stack · Regional Connect</small>
          </div>
          <div className="preview-mern-body">
            <div className="preview-node-chip">
              <Briefcase size={15} />
              <span>Seekers &amp; Providers</span>
            </div>
            <div className="preview-mern-cards">
              <div className="mini-card">
                <b />
                <i />
              </div>
              <div className="mini-card">
                <b />
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (projectId === 'richamakeovers') {
    return (
      <div className="preview-stage preview-indigo" aria-hidden="true">
        <div className="preview-grid-bg" />
        <div className="preview-window">
          <div className="preview-win-bar">
            <span />
            <span />
            <span />
            <small>richamakeovers.com</small>
          </div>
          <div className="preview-brand-body">
            <div className="preview-brand-orb">
              <Sparkles size={20} />
            </div>
            <div className="preview-brand-copy">
              <span className="brand-tag">BRIDAL &amp; EDITORIAL PORTFOLIO</span>
              <strong>RICHA MAKEOVERS</strong>
              <div className="brand-pills">
                <span>Responsive</span>
                <span>SEO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="preview-stage preview-cyan" aria-hidden="true">
      <div className="preview-grid-bg" />
      <div className="preview-window">
        <div className="preview-win-bar">
          <span />
          <span />
          <span />
          <small>React + Firebase</small>
        </div>
        <div className="preview-kitchen-body">
          <div className="preview-icon-badge cyan">
            <UtensilsCrossed size={20} />
          </div>
          <div className="kitchen-rows">
            <div className="kitchen-row">
              <span>Menu Management</span>
              <span className="status-tag">LIVE SYNC</span>
            </div>
            <div className="kitchen-row">
              <span>Firebase Integration</span>
              <span className="status-tag">CLOUD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
