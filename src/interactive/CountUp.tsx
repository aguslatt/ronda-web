import { useEffect, useRef, useState } from 'react'

/**
 * Cifra que cuenta desde cero la primera vez que entra en pantalla.
 * Respeta el formato del texto original (puntos de miles, coma decimal, signos y unidades).
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const match = value.match(/[\d.]+(,\d+)?/)
  const [text, setText] = useState(value)

  useEffect(() => {
    const element = ref.current
    if (!element || !match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const raw = match[0]
    const decimals = match[1] ? match[1].length - 1 : 0
    const target = Number.parseFloat(raw.replace(/\./g, '').replace(',', '.'))
    const thousands = raw.includes('.')
    const format = (n: number) => {
      const fixed = n.toFixed(decimals)
      const [int, dec] = fixed.split('.')
      const intText = thousands ? Number(int).toLocaleString('es-AR') : int
      return value.replace(raw, dec ? `${intText},${dec}` : intText)
    }
    setText(format(0))
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setText(format(target * eased))
          if (t < 1) frame = requestAnimationFrame(tick)
          else setText(value)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{text}</span>
    </span>
  )
}
