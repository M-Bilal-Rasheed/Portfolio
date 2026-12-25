import { useEffect, useRef } from 'react'

const REST = 100

/** Letters widen near the pointer and their neighbours give up the room, so the word keeps its length. */
export default function StretchWord({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current!
    const letters = [...el.children] as HTMLElement[]
    const n = letters.length
    const now = letters.map(() => REST)
    // Size the word to fill its line; --max-size caps the height.
    const fit = () => {
      const kept = letters.map((l) => l.style.fontStretch)
      letters.forEach((l) => { l.style.fontStretch = `${REST}%` })
      el.style.fontSize = '100px'
      const sum = letters.reduce((a, l) => a + l.getBoundingClientRect().width, 0)
      el.style.fontSize = `min(${((el.clientWidth / sum) * 98).toFixed(1)}px, var(--max-size, 999px))`
      letters.forEach((l, i) => { l.style.fontStretch = kept[i] })
    }
    let width = 0
    const watch = new ResizeObserver(() => { if (el.clientWidth !== width) { width = el.clientWidth; fit() } })
    watch.observe(el)
    document.fonts.load('900 100px "Anybody Variable"', text).then(fit)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => watch.disconnect()
    let target = letters.map(() => REST), frame = 0, idle = 0
    const run = () => {
      let moving = false
      letters.forEach((l, i) => {
        const d = target[i] - now[i]
        if (Math.abs(d) < 0.2) return
        now[i] += d * 0.12
        l.style.fontStretch = `${now[i].toFixed(1)}%`
        moving = true
      })
      frame = moving ? requestAnimationFrame(run) : 0
    }
    const aim = (x: number | null) => {
      const raw = letters.map((_, i) => (x === null ? 1 : 0.55 + 1.5 * Math.exp(-(((i + 0.5) / n - x) ** 2) * n * 2.2)))
      const sum = raw.reduce((a, b) => a + b, 0)
      target = raw.map((r) => Math.min(150, Math.max(50, (r / sum) * n * REST)))
      if (!frame) frame = requestAnimationFrame(run)
    }
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      if (e.clientY < b.top - 80 || e.clientY > b.bottom + 80) return
      aim((e.clientX - b.left) / b.width)
      clearTimeout(idle)
      idle = window.setTimeout(() => aim(null), 1400)
    }
    now.fill(50)
    letters.forEach((l) => { l.style.fontStretch = '50%' })
    aim(null)
    addEventListener('pointermove', move, { passive: true })
    return () => { watch.disconnect(); removeEventListener('pointermove', move); cancelAnimationFrame(frame); clearTimeout(idle) }
  }, [text])
  return (
    <span ref={ref} className={`stretch ${className}`} role="text" aria-label={text}>
      {[...text].map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}
    </span>
  )
}
