import StretchWord from '../StretchWord'
import { gallery, wins } from '../data'

export default function Wins() {
  return (
    <>
      <section className="wins" id="wins">
        <h2 className="banner"><StretchWord text="ACHIEVEMENTS" /></h2>
        <div className="wins-list">
          {wins.map((w) => <article key={w.title}><h3>{w.title}</h3><p>{w.text}</p></article>)}
        </div>
      </section>
      {gallery.length > 0 && (
        <section className="photos" aria-label="Photos of Bilal">
          {gallery.map((src) => <div key={src}><img src={src} alt="Bilal Rasheed" loading="lazy" /></div>)}
        </section>
      )}
    </>
  )
}
