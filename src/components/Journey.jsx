import Chapter from './Chapter'
import { JOURNEY_ITEMS } from '../data/portfolio'

export default function Journey({index, select}){
  const item = JOURNEY_ITEMS[index]
  return <Chapter id="journey" number="04" title="Education and experience" action={()=>select((index+1)%JOURNEY_ITEMS.length)} label="Next milestone">
    <h3>My journey<span>.</span></h3>
    <div className="switches">
      {JOURNEY_ITEMS.map((step,i)=><button key={step.id} aria-pressed={i===index}
        onClick={()=>select(i)}>{step.kind}</button>)}
    </div>
    <div key={index} className="signal-copy" aria-live="polite">
      <h4>{item.title}</h4>
      <p>{item.detail}</p>
      <div className="engraving">{item.organization} &nbsp; / &nbsp; {item.meta}</div>
    </div>
  </Chapter>
}
