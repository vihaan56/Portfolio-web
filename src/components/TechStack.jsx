import Chapter from './Chapter'
import { TECH_CATEGORIES } from '../data/portfolio'

export default function TechStack({index,select}){
  const category = TECH_CATEGORIES[index]
  return <Chapter id="skills" number="03" title="Technical skills" action={()=>select((index+1)%TECH_CATEGORIES.length)} label="Next category">
    <h3>My stack<span>.</span></h3>
    <div className="switches" aria-label="Skill categories">
      {TECH_CATEGORIES.map((c,i)=><button key={c.id} aria-pressed={i===index}
        onClick={()=>select(i)}>{c.title}</button>)}
    </div>
    <ul key={index} className="etched" aria-live="polite">
      {category.items.map(item=><li key={item.name}><strong>{item.name}</strong><span>{item.tag}</span></li>)}
    </ul>
  </Chapter>
}
