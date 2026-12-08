import { useEffect } from 'react'

/**
 * Writes a 0 → 1 scroll progress value into a CSS custom property (--p)
 * on the given element. Written straight to the DOM instead of React state
 * so scrolling stays smooth.
 */
export function useScrollFill(ref, { startOffset = 0.7, property = '--p' } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const update = () => {
      const rect = el.getBoundingClientRect()
      const start = window.innerHeight * startOffset
      const denominator = rect.height || 1
      const p = Math.min(1, Math.max(0, (start - rect.top) / denominator))
      el.style.setProperty(property, p.toFixed(4))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref, startOffset, property])
}
