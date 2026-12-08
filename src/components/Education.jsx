import { useRef } from 'react'
import { education } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'
import { useScrollFill } from '../hooks/useScrollFill'

function EducationItem({ item, index }) {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const side = index % 2 === 0 ? 'left' : 'right'

  return (
    <div
      ref={ref}
      className={`edu-item edu-${side} ${inView ? 'is-visible' : ''}`}
      style={{ '--d': `${Math.min(index, 3) * 90}ms` }}
    >
      <div className="edu-card reveal">
        <div className="edu-card-top">
          <span className="edu-index">{String(index + 1).padStart(2, '0')}</span>
          {item.period && <span className="edu-period">{item.period}</span>}
        </div>
        <h3>{item.role}</h3>
        <span className="edu-org">{item.company}</span>
        {item.description && <p>{item.description}</p>}
        {item.metric && <span className="edu-metric">{item.metric}</span>}
      </div>

      <span className="edu-node" aria-hidden="true">
        <i />
      </span>
    </div>
  )
}

export default function Education() {
  const railRef = useRef(null)
  const [headRef, headIn] = useInView({ threshold: 0.4 })
  useScrollFill(railRef, { startOffset: 0.72 })

  return (
    <section id="education" className="edu-section">
      <div className="container">
        <div ref={headRef} className={`section-head reveal ${headIn ? 'is-visible' : ''}`}>
          <span className="eyebrow">05 — Journey</span>
          <h2>
            Academics &amp; <em>achievements.</em>
          </h2>
          <p className="section-sub">
            A running track of the classrooms, hackathons and milestones behind the code.
          </p>
        </div>

        <div className="edu-rail" ref={railRef}>
          <span className="edu-line" aria-hidden="true" />
          {education.map((item, index) => (
            <EducationItem item={item} index={index} key={item.role + item.company} />
          ))}
        </div>
      </div>
    </section>
  )
}
