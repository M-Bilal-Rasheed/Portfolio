import { siGithub } from 'simple-icons'
import { ArrowDownRight, FileText, Mail } from 'lucide-react'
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
      <div className="rings" aria-hidden="true"><i /><i /></div>
      <p className="hero-hello">Hello,<br />it’s me</p>
      {/* The solid name sits behind the portrait; the outline repeats it in front. */}
      <h1 className="hero-title">
        <StretchWord text="BILAL" /> <StretchWord text="RASHEED" />
      </h1>
      <div className="hero-title hero-outline" aria-hidden="true">
        <StretchWord text="BILAL" /><StretchWord text="RASHEED" />
      </div>
      <div className="hero-slot" data-figure="hero" />
      <ul className="hero-links">
        <li><a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><b aria-hidden="true">in</b></a></li>
        <li><a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg></a></li>
        <li><a href={`mailto:${me.email}`} aria-label="Email"><Mail aria-hidden="true" /></a></li>
        <li><a href={me.resume} target="_blank" rel="noreferrer" aria-label="Resume (PDF)"><FileText aria-hidden="true" /></a></li>
      </ul>
      <div className="hero-role">
        <ArrowDownRight aria-hidden="true" />
        <p>Full stack and<br />AI developer</p>
        <a className="btn" href="#work">See my work</a>
      </div>
    </section>
  )
}
