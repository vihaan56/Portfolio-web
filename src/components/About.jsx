import Chapter from './Chapter'
import { PROFILE } from '../data/portfolio'

export default function About(){
  const {institution,graduationYear,cgpa} = PROFILE.education
  return <Chapter id="about" number="01" title="About me">
    {PROFILE.portraitUrl && <div className="portrait"><img alt="Vihaan Chhabra" width="144" height="144"
      src={PROFILE.portraitUrl} loading="lazy" decoding="async" onError={e=>{e.currentTarget.parentElement.hidden=true}}/></div>}
    <h3>Inside my <br/>workshop<span>.</span></h3>
    <p>I'm Vihaan, a computer science student at {institution}. I study AI and machine learning and build full-stack software.</p>
    <p>My projects range from matching résumés to job descriptions to building ordering tools for a cloud kitchen.</p>
    <div className="engraving">B.Tech &nbsp; / &nbsp; Class of {graduationYear} &nbsp; / &nbsp; {cgpa} CGPA</div>
  </Chapter>
}
