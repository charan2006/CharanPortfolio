import { skillGroups, certifications } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'

function SkillCard({ group, index }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <div
      ref={ref}
      className={`skill-card reveal ${inView ? 'is-visible' : ''}`}
      style={{ '--d': `${index * 80}ms` }}
    >
      <div className="skill-card-head">
        <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
        <h3>{group.label}</h3>
      </div>
      <div className="chip-row">
        {group.skills.map((skill) => (
          <span className="chip" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const total = skillGroups.reduce((count, group) => count + group.skills.length, 0)

  return (
    <section id="skills">
      <div className="container">
        <div ref={ref} className={`section-head reveal ${inView ? 'is-visible' : ''}`}>
          <span className="eyebrow">02 — Skills</span>
          <h2>
            The stack I <em>reach for.</em>
          </h2>
          <p className="section-sub">{total} tools across product, backend and AI.</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <SkillCard group={group} index={index} key={group.label} />
          ))}
        </div>

        {certifications?.length > 0 && (
          <div className={`cert-row reveal ${inView ? 'is-visible' : ''}`} style={{ '--d': '240ms' }}>
            <span className="eyebrow">Certified</span>
            {certifications.map((certification) => (
              <span className="chip chip-cert" key={certification}>
                ✦ {certification}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
