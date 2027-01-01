import { useEffect, useRef } from 'react'
import { P, NAMES, ORDER } from '../data/projects'

export default function Projects({ onOpen }) {
  const img = useRef(null)
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 })

  // ảnh xem trước đuổi theo chuột: mỗi khung hình đi thêm 9% quãng đường còn lại
  const follow = () => {
    const s = pos.current
    const el = img.current
    s.x += (s.tx - s.x) * .09
    s.y += (s.ty - s.y) * .09
    el.style.transform = `translate3d(${s.x}px,${s.y}px, 0)`
    const moving = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 1
    s.raf = el.classList.contains('show') || moving ? requestAnimationFrame(follow) : 0
  }

  const move = (e, i) => {
    if (e.pointerType !== 'mouse') return
    const s = pos.current
    const el = img.current
    if (el.getAttribute('src') !== P[i].g[0][1]) el.src = P[i].g[0][1]
    s.tx = Math.min(e.clientX + 16, innerWidth - el.offsetWidth - 16)
    s.ty = Math.max(8, e.clientY - el.offsetHeight - 8)
    if (!el.classList.contains('show')) {
      if (!s.raf) { s.x = s.tx; s.y = s.ty }
      el.classList.add('show')
    }
    if (!s.raf) s.raf = requestAnimationFrame(follow)
  }

  const hide = () => img.current.classList.remove('show')

  useEffect(() => () => cancelAnimationFrame(pos.current.raf), [])

  return (
    <>
      <section id="projects">
        <div className="ph">
          <h2>Projects</h2>
          <p className="q">SELECT * FROM projects ORDER BY created DESC</p>
          <p className="q n">{P.length} rows</p>
        </div>
        <div className="cols-h"><span>name</span><span>description</span><span>stack</span><span>created</span></div>
        <div className="rows" onPointerLeave={hide}>
          {ORDER.map(i => (
            <button className="row" key={i} onPointerMove={e => move(e, i)}
              onClick={e => { hide(); onOpen(i, e) }}>
              <b>{NAMES[i]}</b><span>{P[i].d}</span><small>{P[i].t}</small>
              <em>{i === 3 ? 'planned' : '2026'}</em>
            </button>
          ))}
        </div>
      </section>
      <img id="pv" className="soft" ref={img} alt="" />
    </>
  )
}