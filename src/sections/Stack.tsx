import { useState } from 'react'
import { Plus } from 'lucide-react'
import { projects, type ProjectId } from '../data'
import { stack, type Tech } from '../stack'

const all = stack.flatMap((g) => g.keys)
const builds = ['AI support chat', 'Real-time messaging', 'Online stores', 'Answers from your documents', 'Card payments', 'Dashboards']

function Mark({ tech }: { tech: Tech }) {
  if (tech.logo) return <svg viewBox="0 0 24 24" fill={`#${tech.logo.hex}`} aria-hidden="true"><path d={tech.logo.path} /></svg>
  const Icon = tech.icon!
  return <Icon strokeWidth={2} aria-hidden="true" />
}

export default function Stack() {
  const [project, setProject] = useState<ProjectId | null>(null)
  const [over, setOver] = useState<Tech | null>(null)
  const shown = project ? all.filter((k) => k.used.includes(project)) : all
  const label = project ? `used in ${projects.find((p) => p.id === project)!.name}` : 'skills in my kit'

  return (
    <section className="stack" id="stack">
      <div className="strip" aria-hidden="true">
        <div className="strip-run">
          {[0, 1].map((n) => <span key={n}>{[...builds, ...builds].map((b, i) => <b key={i}>{b}<Plus /></b>)}</span>)}
        </div>
      </div>
      <div className="stack-head">
        <h2>Technical<br />skills</h2>
        <div className="count">
          <p aria-live="polite"><strong key={shown.length}>{shown.length}</strong><span>{label}</span></p>
          <div className="stack-filter" role="group" aria-label="Show the skills used in a project">
            <button type="button" aria-pressed={!project} onClick={() => setProject(null)}>All</button>
            {projects.map((p) => (
              <button key={p.id} type="button" aria-pressed={project === p.id} onClick={() => setProject(p.id)}>{p.name}</button>
            ))}
          </div>
          <p className="count-note">{over ? `${over.name}: ${over.does}` : 'Tap or point at a skill to see what it does.'}</p>
        </div>
      </div>
      <div className="stack-cols">
        {stack.map((g) => (
          <div className="stack-col" key={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.keys.map((k) => (
                <li key={k.name} className={project && !k.used.includes(project) ? 'is-off' : ''}
                  onPointerEnter={() => setOver(k)} onPointerLeave={(e) => e.pointerType === 'mouse' && setOver(null)}>
                  <i><Mark tech={k} /></i>{k.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
