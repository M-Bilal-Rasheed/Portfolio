import { useState } from 'react'
import { me } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(me.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { location.href = `mailto:${me.email}` }
  }
  return (
    <section className="contact" id="contact">
      <div className="contact-slot" data-figure="contact" aria-hidden="true" />
      <div className="contact-text">
        <h2>Tell me what you’re building.</h2>
        <a className="contact-mail" href={`mailto:${me.email}`}>{me.email}</a>
        <div className="contact-actions">
          <a className="btn" href={`mailto:${me.email}`}>Email me</a>
          <button className="btn btn-line" type="button" onClick={copy}><span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span></button>
        </div>
        <ul className="contact-links">
          <li><a href={me.phoneHref}>{me.phone}</a></li>
          <li><a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={me.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={me.resume} target="_blank" rel="noreferrer">Resume (PDF)</a></li>
        </ul>
        <p className="contact-foot">Muhammad Bilal Rasheed, Karachi, Pakistan</p>
      </div>
    </section>
  )
}
