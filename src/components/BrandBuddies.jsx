import { ArrowUpRight } from 'lucide-react'
import Chapter from './Chapter'
import { PROFILE } from '../data/portfolio'

const services = [
  ['Web development','website-development'],
  ['Digital marketing','digital-marketing'],
  ['SEO','seo'],
  ['Branding & creative strategy','branding-creative-strategy'],
]

export default function BrandBuddies(){
  return <Chapter id="brand-buddies" number="06" title="My journey as a founder">
    <h3>Brand Buddies<span>.</span></h3>
    <p>I started with web development. When I founded Brand Buddies with Sonia, I began working on what comes after launch, too — helping customers find the businesses we build sites for.</p>
    <p>Today, our team works with small businesses across India, from the first strategy call to launch and the campaigns that follow.</p>
    <nav className="agency-services" aria-label="Brand Buddies services">
      {services.map(([name,slug])=><a key={slug} href={PROFILE.businessUrl+'services/'+slug}
        target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight aria-hidden="true" size={14}/></a>)}
    </nav>
    <a className="agency-visit" href={PROFILE.businessUrl} target="_blank" rel="noopener noreferrer">
      Visit Brand Buddies <ArrowUpRight size={18} aria-hidden="true"/>
    </a>
  </Chapter>
}
