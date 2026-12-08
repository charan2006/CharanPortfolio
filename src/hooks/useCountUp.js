import { useEffect, useState } from 'react'
import { useInView } from './useInView'

/**
 * Counts from 0 to a target once the element scrolls into view.
 * Uses an interval rather than rAF so it still runs in throttled tabs.
 */
export function useCountUp(target, { decimals = 0, duration = 1500 } = {}) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setValue(target)
      return
    }

    const steps = Math.max(1, Math.round(duration / 32))
    let step = 0
    const timer = setInterval(() => {
      step += 1
      const t = Math.min(1, step / steps)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t === 1) clearInterval(timer)
    }, 32)

    return () => clearInterval(timer)
  }, [inView, target, duration])

  return [ref, value.toFixed(decimals)]
}
