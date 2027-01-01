import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import Contact from './Contact'
import Gallery from './Gallery'
import SplitText from './SplitText'
import { useReveal } from '../hooks/useReveal'
import { P } from '../data/projects'
import { SK, USE } from '../data/skills'
import { EASE, reduced } from '../lib/motion'

const REVEAL = '.crumb,h2.dt,.dhead .lead,.dtb,.pj-cap,.pj-lab,.pj-notes p,.pj-notes h3,.pj-notes li,.pj-share,.pj-next b,.pj-contact .cq,.pj-contact .emme span,.pj-contact .links li,.pj-contact footer'

const link = url => url
  ? <a href={url} target="_blank" rel="noopener">{url.replace(/^https?:\/\//, '')} ↗</a>
  : '—'

function DetailBody({ index, scroller, onClose, onGo }) {
  const root = useRef(null)
  useReveal(root, REVEAL, { scroller })

  const p = P[index]
  const next = (index + 1) % P.length
  const shares = P
    .map((q, j) => ({ j, name: q.n, common: USE[index].filter(s => USE[j].includes(s)) }))
    .filter(x => x.j !== index && x.common.length)
  const info = [
    ['name', p.n],
    ['created_at', p.date || (p.s === 'Planned' ? 'planned' : '2026')],
    ['status', p.s],
    ['stack', p.t],
    ['homepage', link(p.home)],
    ['repository', link(p.repo)],
  ]

  return (
    <div id="body" ref={root}>
      <p className="crumb"><button type="button" onClick={onClose}>project</button> / {p.n}</p>
      <h2 className="dt" aria-label={p.n}><SplitText text={p.n} /></h2>
      <div className="dhead">
        <p className="lead">{p.d}</p>
        <table className="dtb">
          <tbody>
            {info.map(([key, value]) => (
              <tr key={key}>
                <th scope="row">{key === 'name' && <b>PK</b>}{key}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cols"><div><Gallery project={p} /></div></div>
      <p className="pj-cap">{p.n}.thumbnail</p>
      <section className="pj-sec">
        <span className="pj-lab">notes</span>
        <div className="pj-notes">
          {p.notes?.map(text => <p key={text}>{text}</p>)}
          <h3>Scope</h3>
          <ul>{p.f.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      {shares.length > 0 && (
        <section className="pj-sec">
          <span className="pj-lab">shares a stack with</span>
          <div className="pj-list">
            {shares.map(x => {
              const on = x.common.map(s => SK[s]).join(', ')
              return (
                <button type="button" className="pj-share" key={x.j} onClick={() => onGo(x.j)} aria-label={`${x.name}, on ${on}`}>
                  <span><SplitText text={x.name} /></span>
                  <small>on {on}</small>
                </button>
              )
            })}
          </div>
        </section>
      )}
      <button type="button" className="pj-next" onClick={() => onGo(next)} aria-label={`Next record: ${P[next].n}`}>
        <span className="pj-lab">next record</span>
        <b><SplitText text={P[next].n} /></b>
        <i aria-hidden="true">→</i>
      </button>
      <Contact detail />
    </div>
  )
}

export default function ProjectDetail({ index, origin, onClose, onGo }) {
  const box = useRef(null)
  const isOpen = index !== null
  const circle = r => ({ clipPath: `circle(${r} at ${origin.current})` })

  // đóng: thu vòng tròn lại rồi mới báo cho App
  const close = useCallback(() => {
    if (reduced) return onClose()
    box.current.animate([circle('150vmax'), circle('0px')], { duration: 600, easing: EASE, fill: 'forwards' })
      .onfinish = onClose
  }, [onClose])

  // mở: vòng tròn loang từ chỗ bấm, khoá trang nền
  useEffect(() => {
    if (!isOpen) return
    const el = box.current
    const page = document.getElementById('pg')
    const opener = document.activeElement
    el.getAnimations().forEach(a => a.cancel())
    if (!reduced) el.animate([circle('0px'), circle('150vmax')], { duration: 900, easing: EASE })
    page.inert = true
    document.body.style.overflow = 'hidden'
    el.querySelector('#x').focus({ preventScroll: true })
    return () => {
      page.inert = false
      document.body.style.overflow = ''
      opener?.focus({ preventScroll: true })
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = e => e.key === 'Escape' && close()
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [isOpen, close])

  useLayoutEffect(() => { box.current.scrollTop = 0 }, [index])

  return (
    <div id="d" ref={box} hidden={!isOpen} role="dialog" aria-modal="true" aria-label="Project details"
      data-lenis-prevent style={isOpen ? { '--c': P[index].c } : undefined}>
      <div className="top">
        <button className="btn" id="x" onClick={close}>Close</button>
        <button className="btn main" id="nx" onClick={() => onGo((index + 1) % P.length)}>Next project</button>
      </div>
      {isOpen && <DetailBody key={index} index={index} scroller={box} onClose={close} onGo={onGo} />}
    </div>
  )
}
