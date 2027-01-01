import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EASE, reduced } from '../lib/motion'

export default function Gallery({ project }) {
  const images = project.g // [[nhãn, ảnh], ...]
  const stage = useRef(null)
  const [view, setView] = useState({ now: 0, before: null })
  const show = n => setView(v => (n === v.now ? v : { now: n, before: v.now }))

  useEffect(() => {
    if (reduced) return
    const t = setTimeout(() => show((view.now + 1) % images.length), 3800)
    return () => clearTimeout(t)
  }, [view.now, images])

  // ảnh mới được cắt làm 8 lát, mỗi lát trượt vào lệch nhau một chút
  useLayoutEffect(() => {
    if (reduced) return
    stage.current.lastElementChild.querySelectorAll('i').forEach((slice, n) => slice.animate(
      [{ transform: `translateY(${n % 2 ? -101 : 101}%) skewY(12deg)` }, { transform: 'none' }],
      { duration: 700, delay: n * 55, easing: EASE, fill: 'backwards' },
    ))
  }, [view.now])

  const layers = [view.before, view.now].filter(n => n !== null)

  return (
    <>
      <div className="stage" ref={stage} role="img" aria-label={`${project.n} ${images[view.now][0]}`}>
        {layers.map(n => (
          <div key={n}>
            {Array.from({ length: 8 }, (_, k) => (
              <i key={k} style={{ left: `${k * 12.5}%`, backgroundImage: `url("${images[n][1]}")`, backgroundPosition: `${k * 100 / 7}% 0` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="th">
        {images.map(([label], n) => (
          <button key={label} className={n === view.now ? 'btn main' : 'btn'} onClick={() => show(n)}>{label}</button>
        ))}
      </div>
      <p className="note">{images[0][1].includes('svg') ? 'Illustrations, not real screenshots.' : ''}</p>
    </>
  )
}
