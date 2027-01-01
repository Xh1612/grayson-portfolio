import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Marquee from './components/Marquee'
import Schema from './components/Schema'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'
import ProjectDetail from './components/ProjectDetail'
import { useReveal } from './hooks/useReveal'
import { P } from './data/projects'
import { reduced, wipe } from './lib/motion'

const REVEAL = '.first,h1 b,.intro .lead,.count,.ph h2,.jh h2,.abt h2,.abt>p,.jp,.desc,.sktab div,.when,.what>h3,.role,.pts>div,.chips,.cq,.links li,.row'

export default function App() {
  const [index, setIndex] = useState(null) // dự án đang mở, null = đóng
  const origin = useRef('50% 50%') // tâm vòng tròn mở trang chi tiết
  const page = useRef(null)

  useReveal(page, REVEAL, { delay: 1600 })

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, lerp: .09 })
    return () => lenis.destroy()
  }, [])

  const open = useCallback((i, e) => {
    origin.current = e?.clientX ? `${e.clientX}px ${e.clientY}px` : '50% 50%'
    setIndex(i)
  }, [])
  const go = useCallback(i => wipe(P[i].c, () => setIndex(i)), [])
  const close = useCallback(() => setIndex(null), [])

  return (
    <>
      <a className="skip" href="#dev">Skip to content</a>
      <Loader />
      <div id="pg" ref={page}>
        <Nav />
        <Hero />
        <Projects onOpen={open} />
        <Marquee />
        <Schema onOpen={open} />
        <Experience />
        <About />
        <Contact />
      </div>
      <ProjectDetail index={index} origin={origin} onClose={close} onGo={go} />
      <div id="sh" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} />)}</div>
    </>
  )
}
