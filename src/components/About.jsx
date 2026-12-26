import Chapter from './Chapter'
import { PROFILE } from '../data/portfolio'

export default function About(){
  const {institution,graduationYear,cgpa} = PROFILE.education
  return <Chapter id="about" number="01" title="About me">
    {PROFILE.portraitUrl && <div className="portrait"><img alt="Vihaan Chhabra" width="144" height="144"
      src={PROFILE.portraitUrl} loading="lazy" decoding="async" onError={e=>{e.currentTarget.parentElement.hidden=true}}/></div>}
    <h3>Inside my <br/>workshop<span>.</span></h3>
    <p>I’m a software developer and founder of <a className="business-link" href={PROFILE.businessUrl} target="_blank" rel="noopener noreferrer">Brand Buddies ↗</a>, a web development and digital marketing agency.</p>
    <p>I study computer science at {institution}, where I specialize in AI and machine learning.</p>
    <div className="engraving">B.Tech &nbsp; / &nbsp; Class of {graduationYear} &nbsp; / &nbsp; {cgpa} CGPA</div>
  </Chapter>
}
