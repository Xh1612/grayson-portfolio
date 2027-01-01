import { useLayoutEffect, useRef, useState } from 'react'
import { SK, USE } from '../data/skills'
import { NAMES, ORDER } from '../data/projects'

const cls = (...names) => names.filter(Boolean).join(' ')
const same = (a, type, id) => a?.type === type && a.id === id

export default function Schema({ onOpen }) {
  const join = useRef(null)
  const skillEls = useRef([])
  const projectEls = useRef([])
  const [lines, setLines] = useState([])
  const [hover, setHover] = useState(null) // { type: 's' | 'p', id }
  const [pin, setPin] = useState(null)
  const [last, setLast] = useState(null)
  const active = hover ?? pin

  // đo vị trí các nút rồi tính đường cong nối chúng
  useLayoutEffect(() => {
    const draw = () => {
      if (!join.current) return
      const box = join.current.getBoundingClientRect()
      const end = (el, right) => {
        const r = el.getBoundingClientRect()
        return [(right ? r.right : r.left) - box.left, r.top + r.height / 2 - box.top]
      }
      const k = Math.min(34, (end(projectEls.current[0])[0] - end(skillEls.current[0], true)[0]) / 4)
      const foot = ([x, y], d) =>
        `M${x + d * k * .6} ${y - 7}L${x + d * k} ${y}L${x + d * k * .6} ${y + 7}M${x + d * k * .6} ${y}H${x + d * k}`
      const out = []
      USE.forEach((list, p) => list.forEach(s => {
        const [x1, y1] = end(skillEls.current[s], true)
        const [x2, y2] = end(projectEls.current[p])
        const a = x1 + k, c = x2 - k, m = (a + c) / 2
        out.push({ key: `${s}-${p}`, s, p, d: `M${a} ${y1}C${m} ${y1} ${m} ${y2} ${c} ${y2}` })
      }))
      skillEls.current.forEach((el, s) => out.push({ key: `s${s}`, s, foot: true, d: foot(end(el, true), 1) }))
      projectEls.current.forEach((el, p) => out.push({ key: `p${p}`, p, foot: true, d: foot(end(el), -1) }))
      setLines(out)
    }
    const watch = new ResizeObserver(draw)
    watch.observe(join.current)
    document.fonts.ready.then(draw)
    return () => watch.disconnect()
  }, [])

  // kỹ năng và dự án nào đang được làm sáng
  const skills = new Set()
  const projects = new Set()
  if (active?.type === 's') {
    skills.add(active.id)
    USE.forEach((list, p) => list.includes(active.id) && projects.add(p))
  }
  if (active?.type === 'p') {
    projects.add(active.id)
    USE[active.id].forEach(s => skills.add(s))
  }
  const lineOn = l => {
    if (!active) return false
    if (l.foot) return l.s !== undefined ? skills.has(l.s) : projects.has(l.p)
    return active.type === 's' ? l.s === active.id : l.p === active.id
  }

  const pick = target => { setHover(target); setLast(target) }
  const shown = active ?? last
  let query = `SELECT * FROM project_skill; ${USE.flat().length} rows`
  if (shown) {
    const bySkill = shown.type === 's'
    const name = bySkill ? SK[shown.id] : NAMES[shown.id]
    const count = bySkill ? USE.filter(l => l.includes(shown.id)).length : USE[shown.id].length
    query = (
      <>
        SELECT {bySkill ? 'project' : 'skill'} FROM project_skill WHERE {bySkill ? 'skill' : 'project'} = '{name}'
        <b>{count} row{count === 1 ? '' : 's'}</b>
        {!bySkill && <a href="#" onClick={e => { e.preventDefault(); onOpen(shown.id, e) }}>Open {name}</a>}
      </>
    )
  }

  const button = (type, id, els, label, count, onClick) => (
    <button key={id} ref={el => { els.current[id] = el }}
      className={cls((type === 's' ? skills : projects).has(id) && 'on', same(active, type, id) && 'cur', same(pin, type, id) && 'pin')}
      onPointerEnter={() => pick({ type, id })} onFocus={() => pick({ type, id })} onClick={onClick}>
      {label}<small>{count}</small>
    </button>
  )

  return (
    <section id="schema">
      <div className="jh">
        <h2>Skills, linked<br />to projects</h2>
        <p className="q">{'project }o--o{ skill'}</p>
      </div>
      <p className="jp">Every line is one row of the join table, built from the same data as the project list. Pick a skill or a project to follow its links.</p>
      <div className="join" ref={join} onPointerLeave={() => setHover(null)}>
        <svg>
          {lines.map(l => <path key={l.key} d={l.d} className={cls(l.foot && 'ft', lineOn(l) && 'on')} />)}
        </svg>
        <div className="sk">
          {SK.map((name, i) => button('s', i, skillEls, name, USE.filter(l => l.includes(i)).length,
            () => setPin({ type: 's', id: i })))}
        </div>
        <div className="pj">
          {ORDER.map(i => button('p', i, projectEls, NAMES[i], USE[i].length,
            e => { setPin({ type: 'p', id: i }); onOpen(i, e) }))}
        </div>
      </div>
      <p className="sql">{query}</p>
      <p className="note">Also: Postman and Visual Studio 2022.</p>
    </section>
  )
}
