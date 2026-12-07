import Media from './Media.jsx'
import ProjectGrid from './ProjectGrid.jsx'
import { Link } from '../router.jsx'
import { projects, show } from '../content.js'

export default function Work() {
  const featured = projects.filter((p) => p.featured)
  return (
    <section id="work" className="wrap sec">
      <div className="head-row">
        <div className="stack">
          <p className="eyebrow">Selected work</p>
          <h2>The details make <em>the difference.</em></h2>
        </div>
        <Link className="link-arrow rule" href="/projects">View all projects →</Link>
      </div>
      <ProjectGrid items={featured} />
      {show.featuredProject && (
          <div className="feature">
            <Media label="Before photo" />
            <div className="copy">
              <div className="label">In progress · [LOCATION]</div>
              <h3>[Featured project name]</h3>
              <p>Follow the transformation from first walkthrough to finished home, with same-angle before and after photos of real work.</p>
              <a className="link-arrow" href="#contact">Follow the project ↗</a>
            </div>
          </div>
        )}
    </section>
  )
}
