import { useEffect, useRef } from 'react'
import { profile, workExperience } from '../data/portfolioData'

export default function WorkExperience() {
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const pin = pinRef.current
    const track = trackRef.current
    if (!pin || !track) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 820px)')
    let overflow = 0

    const paint = () => {
      if (reduced.matches || narrow.matches || overflow <= 0) {
        track.style.transform = ''
        if (barRef.current) barRef.current.style.transform = 'scaleX(0)'
        return
      }
      const rect = pin.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -rect.top / overflow))
      track.style.transform = `translate3d(${-(progress * overflow).toFixed(1)}px, 0, 0)`
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`
    }

    const layout = () => {
      if (reduced.matches || narrow.matches) {
        pin.style.height = ''
        paint()
        return
      }
      overflow = Math.max(0, track.scrollWidth - window.innerWidth + 64)
      pin.style.height = overflow > 0 ? `${window.innerHeight + overflow}px` : ''
      paint()
    }

    layout()

    // Re-measure when the track's content size changes (fonts, layout, HMR).
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(layout) : null
    resizeObserver?.observe(track)

    window.addEventListener('scroll', paint, { passive: true })
    window.addEventListener('resize', layout)
    reduced.addEventListener?.('change', layout)
    narrow.addEventListener?.('change', layout)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', paint)
      window.removeEventListener('resize', layout)
      reduced.removeEventListener?.('change', layout)
      narrow.removeEventListener?.('change', layout)
    }
  }, [])

  return (
    <section id="experience" className="work-section">
      <div className="work-pin" ref={pinRef}>
        <div className="work-sticky">
          <div className="work-head container">
            <div>
              <span className="eyebrow">04 — Experience</span>
              <h2>
                Where I've <em>worked.</em>
              </h2>
            </div>
            <span className="work-hint">
              Scroll <i aria-hidden="true">→</i>
            </span>
          </div>

          <div className="work-viewport">
            <div className="work-track" ref={trackRef}>
              {workExperience.map((job, index) => (
                <article className="work-card work-card-role" key={job.company}>
                  <div className="work-card-top">
                    <span className="work-step">{String(index + 1).padStart(2, '0')}</span>
                    {job.period && <span className="work-period">{job.period}</span>}
                  </div>
                  <h3>{job.role}</h3>
                  <span className="work-company">
                    {job.company} · {job.location}
                  </span>
                  <p className="work-summary">{job.summary}</p>
                  <ul className="work-list">
                    {job.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <article className="work-card work-card-tools">
                <span className="work-step">02</span>
                <h3>What I worked with</h3>
                <div className="chip-row">
                  {workExperience[0].tools.map((tool) => (
                    <span className="chip" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="work-summary">
                  Shipping changes on a live hiring platform — testing, API validation and
                  interface design.
                </p>
              </article>

              <article className="work-card work-card-cta">
                <span className="work-step">03</span>
                <h3>
                  Open to new
                  <br />
                  <em className="gradient-text">roles.</em>
                </h3>
                <p>{profile.location} · remote friendly</p>
                <a className="btn btn-primary" href="#contact">
                  Start a conversation
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            </div>
          </div>

          <div className="work-progress" aria-hidden="true">
            <span ref={barRef} />
          </div>
        </div>
      </div>
    </section>
  )
}
