import symbolRev from '../assets/symbol-rev.png'
import ProjectGrid from './ProjectGrid.jsx'
import Contact from './Contact.jsx'
import { Link } from '../router.jsx'
import { projects } from '../content.js'

export default function ProjectsPage() {
  return (
    <>
      <section className="on-navy page-hero">
        <img className="motif" src={symbolRev} alt="" aria-hidden="true" />
        <div className="wrap">
          <Link className="back-link" href="/#work">← Back to home</Link>
          <p className="eyebrow light">Our work</p>
          <h1>All <em>projects.</em></h1>
          <p className="lead">{projects.length} projects across South Florida. Select any photo to view it larger.</p>
        </div>
      </section>
      <section className="wrap sec">
        <ProjectGrid items={projects} />
      </section>
      <Contact />
    </>
  )
}