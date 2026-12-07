import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Work from './components/Work.jsx'
import Expertise from './components/Expertise.jsx'
import Approach from './components/Approach.jsx'
import Team from './components/Team.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectsPage from './components/ProjectsPage.jsx'
import { usePath } from './router.jsx'

const HOME_TITLE = document.title

export default function App() {
  const path = usePath().replace(/\/+$/, '') || '/'
  const onProjects = path === '/projects'

  useEffect(() => {
    document.title = onProjects ? 'All projects | Coastal Renovation & Construction Solutions' : HOME_TITLE
  }, [onProjects])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        {onProjects ? (
          <ProjectsPage />
        ) : (
          <>
            <Hero />
            <Intro />
            <Work />
            <Expertise />
            <Approach />
            <Team />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
