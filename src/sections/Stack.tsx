import { Plus } from 'lucide-react'
import StretchWord from '../StretchWord'
import { stack, type Tech } from '../stack'

const builds = ['AI support chat', 'Real-time messaging', 'Online stores', 'Answers from your documents', 'Card payments', 'Dashboards']

function Mark({ tech }: { tech: Tech }) {
  if (tech.logo) return <svg viewBox="0 0 24 24" fill={`#${tech.logo.hex}`} aria-hidden="true"><path d={tech.logo.path} /></svg>
  const Icon = tech.icon!
  return <Icon strokeWidth={2} aria-hidden="true" />
}

export default function Stack() {
  return (
    <section className="stack" id="stack">
      <div className="strip" aria-hidden="true">
        <div className="strip-run">
          {[0, 1].map((n) => <span key={n}>{[...builds, ...builds].map((b, i) => <b key={i}>{b}<Plus /></b>)}</span>)}
        </div>
      </div>
      <h2 className="stack-title"><StretchWord text="SKILLS" /></h2>
      <div className="stack-cols">
        {stack.map((g) => (
          <div className="stack-col" key={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.keys.map((k) => (
                <li key={k.name}><i><Mark tech={k} /></i>{k.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
