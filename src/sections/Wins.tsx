import StretchWord from '../StretchWord'
import { gallery } from '../data'

export default function Wins() {
  return (
    <>
      <section className="wins" id="wins">
        <h2>Two hackathons, two wins</h2>
        <div className="win">
          <StretchWord text="AGENTHACK" />
          <p><strong>1st place, AgentHack 2026</strong> with Team Teen Haseen</p>
        </div>
        <div className="win">
          <StretchWord text="IEEE" />
          <p><strong>Winner, IEEE Hackathon</strong> with Team BuildandDebug</p>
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
