import Media from './Media.jsx'
import { team, partners, show } from '../content.js'

export default function Team() {
  return (
    <>
      {show.team && (
        <section id="team" className="wrap sec" style={{ paddingBottom: 40 }}>
          <div className="stack" style={{ marginBottom: 40 }}>
            <p className="eyebrow">The Coastal team</p>
            <h2>The people <em>behind the build.</em></h2>
          </div>
          <div className="grid g-team">
            {team.map((m, i) => (
              <div key={i} className="member">
                <Media src={m.image} alt={m.name} label="Portrait" portrait />
                <div className="name">{m.name}</div>
                <div className="role">{m.role}</div>
                <p>{m.bio}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {show.partners && (
        <section className="wrap" style={{ paddingBottom: 96 }}>
          <p className="eyebrow" style={{ marginBottom: 24 }}>Trusted partners</p>
          <div className="grid g-partners">
            {partners.map((p, i) => <div key={i} className="partner">{p}</div>)}
          </div>
        </section>
      )}
    </>
  )
}
