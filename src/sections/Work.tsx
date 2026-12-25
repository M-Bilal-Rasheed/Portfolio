import { projects } from '../data'

export default function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work-intro"><h2 id="work-title">Three products, live on the web</h2></div>
      {projects.map((p) => (
        <div className="sheet-track" key={p.id}>
          <article className={`sheet sheet-${p.id}`}>
            <div className="sheet-text">
              <h3>{p.name}</h3>
              <p className="sheet-kind">{p.kind}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="sheet-stack">{p.stack}</p>
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">Open {p.name}</a>
            </div>
            <a className="sheet-shot" href={p.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={`/work/${p.id}.jpg`} alt="" width="1440" height="900" loading="lazy" />
            </a>
          </article>
        </div>
      ))}
    </section>
  )
}
