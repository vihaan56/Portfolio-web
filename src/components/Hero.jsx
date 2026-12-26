import { ArrowDown, ArrowUpRight, Github, Layers } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function Hero({ open, toggle }) {
  return (
    <section className="intro" id="home" aria-labelledby="hero-title">
      <div className="identity">
        <div className="instrument"><i /> SOFTWARE DEVELOPER</div>
        <h1 id="hero-title">Vihaan<br/>Chhabra<span>.</span></h1>
        <p>I build full-stack applications and machine learning tools that solve everyday problems.</p>
        <div className="intro-links">
          <a href="#projects">View projects <ArrowUpRight size={18}/></a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
        </div>
      </div>
      <div className="instrument-bar">
        <a href="#about"><ArrowDown size={18}/> Enter the core</a>
        <button type="button" aria-pressed={open} onClick={toggle}>
          <Layers size={15}/> {open ? 'Close' : 'Open'} iris
        </button>
        <span>FIG. 01 &nbsp; / &nbsp; DIGITAL CORE</span>
      </div>
    </section>
  )
}
