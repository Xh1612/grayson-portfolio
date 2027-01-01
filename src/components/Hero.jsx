import { Fragment, useCallback, useRef, useState } from 'react'
import Letter from './Letter'
import { useHoneycomb } from '../hooks/useHoneycomb'
import { P } from '../data/projects'

const NAME = 'Grayson Hex'
const WORDS = [['Grayson', 0], ['Hex', 8]] // [từ, vị trí bắt đầu trong NAME]
const FIRST = 'Nguyen Hoang'
const ROWS = [
  ['PK', 'handle', 'varchar', 'grayson_hex'],
  ['', 'role', 'varchar', 'Software engineering student'],
  ['', 'builds_with', 'text[]', 'C#, ASP.NET Core MVC, Web API'],
  ['', 'stores_in', 'text[]', 'SQL Server, EF Core'],
  ['', 'ships_with', 'text[]', 'GitHub, Swagger, Visual Studio'],
  ['', 'open_to', 'varchar', 'Internship or junior role'],
]

export default function Hero() {
  const canvas = useRef(null)
  const [lit, setLit] = useState(() => [...NAME].map(c => c === ' '))
  const [ms] = useState(() => Math.round(performance.now()))
  useHoneycomb(canvas)

  const light = useCallback((i, on) => setLit(a => a.map((v, k) => (k === i ? on : v))), [])

  return (
    <header id="top">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="hero">
        <div className="bytes" aria-hidden="true">
          {[...NAME].map((c, i) => (
            <i key={i} className={lit[i] ? 'on' : ''}>{c.charCodeAt(0).toString(16).toUpperCase()}</i>
          ))}
        </div>
        <p className="first" aria-label={FIRST}>
          {[...FIRST].map((c, i) => (c === ' ' ? ' ' :<Letter key={i} char={c} ticks={20 + i * 3} />))}
        </p>
        <h1 aria-label={NAME}>
          {WORDS.map(([word, start], w) => (
            <Fragment key={word}>
              {w > 0 && ' '}
              <b aria-hidden="true">
                {[...word].map((c, k) => (
                  <Letter key={k} char={c} ticks={30 + (start + k) * 4} onState={on => light(start + k, on)} />
                ))}
              </b>
            </Fragment>
          ))}
        </h1>
      </div>
      <div className="hgrid">
        <div className="intro">
          <p className="lead">Software engineering student focused on the back end. I build web apps and APIs with C# and ASP.NET Core, and design the networks they run on.</p>
          <p className="count">{P.length} project rows, page ready in {ms} ms</p>
        </div>
        <div className="erd" id="dev">
          <div className="ent">
            <div className="ent-h"><b>developers</b><span>1 row</span></div>
            {ROWS.map(([key, name, type, value]) => (
              <div className="r" key={name}><i>{key}</i><b>{name}</b><span>{type}</span><em>{value}</em></div>
            ))}
          </div>
          <div className="link">
            <svg viewBox="0 0 40 120" width="40" height="120" aria-hidden="true">
              <path className="ants" d="M20 0V104" />
              <path d="M9 9H31M20 102L7 120M20 102L33 120M20 102V120" />
            </svg>
            <span>builds 1:N projects</span>
          </div>
        </div>
      </div>
    </header>
  )
}