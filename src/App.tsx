import { useEffect, useRef } from 'react'
import { portrait } from './data'
import { mountMotion } from './motion'
import About from './sections/About'
import Career from './sections/Career'
import Contact from './sections/Contact'
import Hero, { Nav } from './sections/Hero'
import Stack from './sections/Stack'
import Wins from './sections/Wins'
import Work from './sections/Work'

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let stop: (() => void) | undefined, left = false
    import('./figure').then(({ mountFigure }) => { if (!left) stop = mountFigure(canvas.current!, portrait) })
    return () => { left = true; stop?.() }
  }, [])
  useEffect(() => mountMotion(), [])
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <canvas ref={canvas} className="figure" aria-hidden="true" />
      <Nav />
      <main>
        <Hero /><About /><Career /><Work /><Stack /><Wins /><Contact />
      </main>
    </>
  )
}
