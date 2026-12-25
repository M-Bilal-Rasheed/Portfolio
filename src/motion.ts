import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export function mountMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  gsap.registerPlugin(ScrollTrigger)
  const lenis = new Lenis({ anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (t: number) => lenis.raf(t * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  const mm = gsap.matchMedia()
  mm.add('all', () => {
    // Years stretch open as they arrive.
    gsap.utils.toArray<HTMLElement>('.career-year').forEach((el) => {
      gsap.fromTo(el, { fontStretch: '50%' }, { fontStretch: '150%', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 40%', scrub: true } })
    })
  })
  mm.add('(min-width: 1000px) and (min-height: 700px)', () => {
    // Each project opens like a laptop lid, then sinks behind the next one.
    const tracks = gsap.utils.toArray<HTMLElement>('.sheet-track')
    tracks.forEach((track, i) => {
      gsap.fromTo(track.querySelector('.sheet-shot'), { rotateX: 58, yPercent: 0 }, {
        rotateX: 0, yPercent: 0, ease: 'none', scrollTrigger: { trigger: track, start: 'top 75%', end: 'top top', scrub: true },
      })
      if (i < tracks.length - 1) {
        gsap.to(track.querySelector('.sheet'), { scale: 0.92, ease: 'none', scrollTrigger: { trigger: tracks[i + 1], start: 'top bottom', end: 'top top', scrub: true } })
      }
    })
  })
  document.fonts.ready.then(() => ScrollTrigger.refresh())

  return () => { mm.revert(); gsap.ticker.remove(raf); lenis.destroy() }
}
