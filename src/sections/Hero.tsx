import StretchWord from '../StretchWord'
import { me } from '../data'

export function Nav() {
  return (
    <header className="nav">
      <a className="nav-name" href="#top">Bilal Rasheed</a>
      <nav aria-label="Main">
        <a href="#about">About</a><a href="#work">Work</a><a href="#stack">Stack</a><a href="#contact">Contact</a>
      </nav>
      <a className="nav-resume" href={me.resume} target="_blank" rel="noreferrer">Resume</a>
    </header>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <h1>
        <span className="hero-first">Muhammad</span>
        <StretchWord text="BILAL" className="hero-name" />
        <span className="hero-last">Rasheed</span>
      </h1>
      <div className="hero-slot" data-figure="hero" />
      <p className="hero-role">Full stack developer in Karachi, building web apps with AI inside them.</p>
      <div className="hero-actions">
        <a className="btn" href="#work">See my work</a>
        <a className="btn btn-line" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn btn-line" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </section>
  )
}
