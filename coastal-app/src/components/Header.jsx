import logo from '../assets/compact-light.png'
import { nav } from '../content.js'
import { Link } from '../router.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Coastal Renovation and Construction Solutions, home">
          <img src={logo} alt="Coastal" />
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
          <Link className="btn btn-navy" href="/#contact">Start a project</Link>
        </nav>
      </div>
    </header>
  )
}
