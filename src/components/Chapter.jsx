export default function Chapter({id, number, title, children, action, label}) {
  return <section id={id} className="chapter" aria-labelledby={id+'-heading'}>
    <div className="chapter-track">
      <div className="chapter-copy">
        <h2 id={id+'-heading'}><span>{number}</span> {title}</h2>
        {children}
      </div>
      {action && <button className="object-action" onClick={action} aria-label={label}>
        <span>{label} ↗</span>
      </button>}
    </div>
  </section>
}
