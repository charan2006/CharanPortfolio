import { about, profile } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

function Stat({ stat, index }) {
  const [ref, value] = useCountUp(stat.value, { decimals: stat.decimals })

  return (
    <div className="stat reveal is-visible" style={{ '--d': `${index * 90}ms` }}>
      <span ref={ref} className="stat-value">
        {value}
        <em>{stat.suffix}</em>
      </span>
      <span className="stat-label">{stat.label}</span>
    </div>
  )
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.25 })

  return (
    <section id="about">
      <div className="container">
        <div ref={ref} className={`section-head reveal ${inView ? 'is-visible' : ''}`}>
          <span className="eyebrow">01 — About</span>
          <h2>
            Full-stack, with an <em>AI edge.</em>
          </h2>
        </div>

        <div className="about-grid">
          <div className={`about-text reveal ${inView ? 'is-visible' : ''}`} style={{ '--d': '120ms' }}>
            <p className="about-lead">{profile.summary}</p>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="about-note">
              <span className="about-note-label">Currently</span>
              <span>Deepening AI integration, advanced React and backend architecture.</span>
            </div>
          </div>

          <div className="stat-list">
            {about.stats.map((stat, index) => (
              <Stat stat={stat} index={index} key={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
