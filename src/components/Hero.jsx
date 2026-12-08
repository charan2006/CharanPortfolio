import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolioData'
import profilePic from '../assets/profile1.jpeg'

const roles = profile.headline

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const auroraRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const timer = setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length)
    }, 2800)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return

    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 46
      const y = (event.clientY / window.innerHeight - 0.5) * 46
      if (auroraRef.current) {
        auroraRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero-aurora" ref={auroraRef} aria-hidden="true">
        <span className="hero-blob hero-blob-1" />
        <span className="hero-blob hero-blob-2" />
      </div>
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-left">
          <span className="availability">
            <i aria-hidden="true" />
            {profile.availability}
          </span>

          <h1 className="hero-name">
            Charanjeet
            <br />
            <em>Sattarapu</em>
          </h1>

          <p className="hero-role">
            <span className="hero-role-slash">/</span>
            <span key={roleIndex} className="hero-role-text">
              {roles[roleIndex]}
            </span>
          </p>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              Explore my work
              <span aria-hidden="true">↓</span>
            </a>
            <a
              className="btn btn-ghost"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-meta">
            <span>{profile.location}</span>
            <span className="hero-meta-dot" aria-hidden="true" />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-portrait">
            <span className="hero-ring" aria-hidden="true" />
            <span className="hero-ring hero-ring-2" aria-hidden="true" />
            <div className="hero-photo-frame">
              <img src={profilePic} alt={profile.name} className="hero-photo" />
            </div>
            <span className="float-chip chip-react">React</span>
            <span className="float-chip chip-node">Node</span>
            <span className="float-chip chip-ai">Gen&nbsp;AI</span>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span>scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
