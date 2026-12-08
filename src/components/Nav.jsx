import { useEffect, useState } from 'react'

const links = [
  { href: 'about', label: 'About' },
  { href: 'skills', label: 'Skills' },
  { href: 'projects', label: 'Projects' },
  { href: 'experience', label: 'Experience' },
  { href: 'education', label: 'Education' },
  { href: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('about')
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      setScrolled(window.scrollY > 24)

      let current = links[0].href
      links.forEach(({ href }) => {
        const section = document.getElementById(href)
        if (section && section.getBoundingClientRect().top <= 140) current = href
      })
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="nav-logo" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="nav-logo-mark" aria-hidden="true" />
          Charanjeet<span className="nav-logo-dot">.</span>
          <em>dev</em>
        </a>

        <nav>
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={`#${link.href}`}
                  className={active === link.href ? 'is-active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="nav-cta" href="#contact">
          Let's talk
        </a>

        <button
          className={`menu-btn ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </div>
      <span className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}
