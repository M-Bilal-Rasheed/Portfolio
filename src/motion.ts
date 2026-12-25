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
  mm.add('(min-width: 800px)', () => {
    // Each laptop opens as it scrolls in and its phone slides up beside it.
    gsap.utils.toArray<HTMLElement>('.job-stage').forEach((stage) => {
      const scrollTrigger = { trigger: stage, start: 'top 95%', end: 'top 30%', scrub: true }
      gsap.fromTo(stage.querySelector('.laptop-lid'), { rotateX: -72 }, { rotateX: 0, ease: 'none', scrollTrigger })
      gsap.fromTo(stage.querySelector('.phone'), { yPercent: 70 }, { yPercent: 0, ease: 'none', scrollTrigger })
    })
  })
  document.fonts.ready.then(() => ScrollTrigger.refresh())

  return () => { mm.revert(); gsap.ticker.remove(raf); lenis.destroy() }
}
