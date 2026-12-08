import { useEffect } from 'react'

/**
 * A soft light that trails the pointer across the whole page.
 * Skipped for touch devices and reduced-motion users.
 */
export default function Spotlight() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (reduced.matches || !pointerFine.matches) return

    const root = document.documentElement
    const onMove = (event) => {
      root.style.setProperty('--spot-x', `${event.clientX}px`)
      root.style.setProperty('--spot-y', `${event.clientY}px`)
      root.style.setProperty('--spot-on', '1')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return <div className="spotlight" aria-hidden="true" />
}
