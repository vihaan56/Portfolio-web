import { Github, Instagram, Linkedin, Mail, Globe } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const channels = [
  ['Brand Buddies', PROFILE.businessUrl, Globe],
  ['GitHub', PROFILE.githubUrl, Github],
  ['Instagram', PROFILE.instagramUrl, Instagram],
  ['LinkedIn', PROFILE.linkedinUrl, Linkedin],
  ['Email', PROFILE.publicEmail && 'mailto:' + PROFILE.publicEmail, Mail],
]

export default function SocialLinks({footer=false}){
  return channels.map(([label, href, Icon])=>href && (
    <a key={label} className={footer?'footer-link':'action-line'} href={href}
       target={label==='Email'?undefined:'_blank'} rel="noopener noreferrer">
      <Icon size={16} aria-hidden="true"/>{label}
    </a>
  ))
}
