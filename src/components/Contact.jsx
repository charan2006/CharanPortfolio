import { useState } from 'react'
import { profile } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact">
      <div className="container">
        <div ref={ref} className={`contact-box reveal ${inView ? 'is-visible' : ''}`}>
          <div className="contact-glow" aria-hidden="true" />
          <span className="eyebrow">06 — Contact</span>
          <h2>
            Let's build something
            <br />
            <em>worth shipping.</em>
          </h2>
          <p className="contact-sub">
            Open to full-stack and AI-focused roles, collaborations and interesting problems.
          </p>

          <div className="contact-links">
            <button className="btn btn-primary" onClick={copyEmail} type="button">
              {copied ? 'Email copied ✓' : profile.email}
            </button>
            <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
          </div>

          <div className="contact-socials">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
