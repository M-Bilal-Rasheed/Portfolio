import { ArrowUpRight } from 'lucide-react'
import StretchWord from '../StretchWord'
import { projects } from '../data'

export default function Work() {
  return (
    <section className="work" id="work">
      <h2 className="work-title"><StretchWord text="PROJECTS" /></h2>
      <div className="work-grid">
        {projects.map((p) => (
          <article className={`job job-${p.id}`} key={p.id}>
            <a className="job-stage" href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>
              <span className="laptop">
                <span className="laptop-lid"><img src={`/work/${p.id}.webp`} alt="" loading="lazy" /></span>
                <span className="laptop-base" />
              </span>
              <span className="phone"><img src={`/work/${p.id}-phone.webp`} alt="" loading="lazy" /></span>
              <span className="job-open"><ArrowUpRight aria-hidden="true" /></span>
            </a>
            <div className="job-head">
              <div><h3>{p.name}</h3><p className="job-kind">{p.kind}</p></div>
              <ul className="job-tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <ul className="job-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
