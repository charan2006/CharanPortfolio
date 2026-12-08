import Nav from './components/Nav'
import Spotlight from './components/Spotlight'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import ProjectsShowcase from './components/ProjectsShowcase'
import WorkExperience from './components/WorkExperience'
import Education from './components/Education'
import Contact from './components/Contact'
import { profile } from './data/portfolioData'

export default function App() {
  return (
    <>
      <Spotlight />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectsShowcase />
        <WorkExperience />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="footer-mono">Designed &amp; built with React + Vite</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
