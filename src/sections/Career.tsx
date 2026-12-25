import { timeline } from '../data'

export default function Career() {
  return (
    <section className="career" id="career">
      <h2>Experience and education</h2>
      <div className="career-grid">
        <div className="career-line" data-stream aria-hidden="true" />
        <ol>
          {timeline.map((t) => (
            <li key={t.title}>
              <div className="career-year" aria-hidden="true">{t.when}</div>
              <div className="career-body">
                <h3>{t.title}</h3>
                <p className="career-place">{t.place}</p>
                <p className="career-span">{t.span}</p>
                <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
