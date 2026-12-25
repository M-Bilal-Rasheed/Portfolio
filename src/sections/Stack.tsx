import { useEffect, useRef, useState } from 'react'
import { projects, type ProjectId } from '../data'
import { stack, type Tech } from '../stack'

const all = stack.flatMap((g) => g.keys)
const nameOf = (id: ProjectId) => projects.find((p) => p.id === id)!.name

function Mark({ tech, size }: { tech: Tech; size: number }) {
  if (tech.logo) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill={`#${tech.logo.hex}`} aria-hidden="true"><path d={tech.logo.path} /></svg>
  }
  const Icon = tech.icon!
  return <Icon size={size} strokeWidth={2} aria-hidden="true" />
}

export default function Stack() {
  const [active, setActive] = useState<Tech>(all.find((k) => k.name === 'React.js')!)
  const [project, setProject] = useState<ProjectId | null>(null)
  const deck = useRef<HTMLDivElement>(null)
  const last = useRef<Tech | null>(null)

  // Typing a letter presses the next key that starts with it.
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key)) return
      const r = deck.current!.getBoundingClientRect()
      if (r.top > innerHeight * 0.7 || r.bottom < innerHeight * 0.3) return
      const hits = all.filter((k) => k.name[0].toLowerCase() === e.key.toLowerCase())
      if (!hits.length) return
      const next = hits[(hits.indexOf(last.current!) + 1) % hits.length]
      last.current = next
      setProject(null)
      setActive(next)
    }
    addEventListener('keydown', down)
    return () => removeEventListener('keydown', down)
  }, [])

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    deck.current!.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`)
    deck.current!.style.setProperty('--rx', `${9 - ((e.clientY - r.top) / r.height - 0.5) * 6}deg`)
  }

  return (
    <section className="stack" id="stack">
      <div className="stack-head">
        <h2>The keys I build with</h2>
        <div className="stack-filter" role="group" aria-label="Show the keys used in a project">
          <span>Used in</span>
          {projects.map((p) => (
            <button key={p.id} type="button" aria-pressed={project === p.id} onClick={() => setProject(project === p.id ? null : p.id)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div className="deck-stage" onPointerMove={tilt}>
        <div className="deck" ref={deck}>
          <div className="screen" aria-live="polite">
            <span className="screen-mark"><Mark tech={active} size={40} /></span>
            <strong>{active.name}</strong>
            <span className="screen-does">{active.does}</span>
            <span className="screen-used">{active.used.length ? `In ${active.used.map(nameOf).join(', ')}` : ''}</span>
          </div>
          {stack.map((g) => (
            <div className="row" key={g.group} role="group" aria-label={g.group}>
              <span className="row-name" aria-hidden="true">{g.short}</span>
              <div className="row-keys">
                {g.keys.map((k) => {
                  const down = project ? k.used.includes(project) : active === k
                  return (
                    <button
                      key={k.name} type="button" aria-pressed={down}
                      className={`key${down ? ' is-down' : ''}${project && !down ? ' is-off' : ''}`}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(k)}
                      onFocus={() => setActive(k)}
                      onClick={() => { setProject(null); setActive(k) }}
                    >
                      <span className="cap"><Mark tech={k} size={30} /><span>{k.name}</span></span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
