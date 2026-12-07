import { services } from '../content.js'
import { ServiceIcon } from './Icons.jsx'

export default function Expertise() {
  return (
    <section id="expertise" className="sand">
      <div className="wrap sec">
        <div className="stack" style={{ marginBottom: 40 }}>
          <p className="eyebrow">Our expertise</p>
          <h2>One trusted partner. <em>Every chapter of home.</em></h2>
        </div>
        <div className="grid g-svc">
          {services.map((s) => (
            <article key={s.title} className="svc">
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <div className="rule" />
              <p>{s.blurb}</p>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <a className="link-arrow" href="#contact">Learn more →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
