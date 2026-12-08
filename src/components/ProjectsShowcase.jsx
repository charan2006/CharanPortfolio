import { useRef } from 'react'
import { projects, skillGroups } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'

const strip = skillGroups.flatMap((group) => group.skills)
const marqueeItems = [...strip, ...strip]

function ProjectCard({ project, index }) {
  const [revealRef, inView] = useInView({ threshold: 0.2 })
  const cardRef = useRef(null)

  const handleMove = (event) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    card.style.setProperty('--ry', `${((x - 0.5) * 13).toFixed(2)}deg`)
    card.style.setProperty('--rx', `${((0.5 - y) * 13).toFixed(2)}deg`)
    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={revealRef}
      className={`proj-tilt reveal ${inView ? 'is-visible' : ''}`}
      style={{ '--d': `${index * 110}ms` }}
    >
      <article
        ref={cardRef}
        className="proj-card"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <span className="proj-glow" aria-hidden="true" />

        <div className="proj-card-top">
          <span className="proj-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="proj-arrow" aria-hidden="true">
            ↗
          </span>
        </div>

        <h3 className="proj-title">{project.title}</h3>
        <span className="proj-tagline">{project.tagline}</span>
        <p className="proj-desc">{project.description}</p>

        <div className="tag-row proj-tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <a
          className="project-link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.linkLabel}
        </a>
      </article>
    </div>
  )
}

export default function ProjectsShowcase() {
  const [headRef, headIn] = useInView({ threshold: 0.4 })

  return (
    <section id="projects" className="proj-section">
      <div className="container">
        <div ref={headRef} className={`section-head reveal ${headIn ? 'is-visible' : ''}`}>
          <span className="eyebrow">03 — Projects</span>
          <h2>
            Things I've <em>shipped.</em>
          </h2>
          <p className="section-sub">
            Four products, three of them live. Hover a card — it tilts toward your
            cursor and lights up with the stack behind it.
          </p>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span className="marquee-item" key={`${item}-${i}`}>
              {item}
              <i>◆</i>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="proj-grid">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
