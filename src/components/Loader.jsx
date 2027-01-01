import { useEffect, useState } from 'react'
import { reduced } from '../lib/motion'

export default function Loader() {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (n >= 100) return
    const t = setTimeout(() => setN(v => Math.min(100, v + 4)), 60)
    return () => clearTimeout(t)
  }, [n])

  if (reduced) return null
  return (
    <div id="ld" className={n === 100 ? 'done' : ''} aria-hidden="true">
      <span>GET /grayson-hex</span>
      <b>{String(n).padStart(3, '0')}</b>
    </div>
  )
}