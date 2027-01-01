import { useEffect, useState } from "react";
import { ME } from '../data/me'
import { P } from '../data/projects'
import { wipe } from '../lib/motion'

const LINKS = [['#projects', 'Work'], ['#schema', 'Schema'], ['#course', 'Experience'], ['#about', 'About'], ['#contact', 'Contact']]

const savedTheme = () => {
    try{return localStorage.th === '1' } catch {return false}
}

export default function Nav() {
    const [light, setLight] = useState(savedTheme)

    useEffect(() => {
        document.documentElement.classList.toggle('light',light)
        try{localStorage.th=light ? '1' : '0'} catch { /* trinh duyet chan luu */}
    }, [light])

    const go = (e, hash, i) => {
        e.preventDefault()
        wipe(P[i % 4].c, () => document.querySelector(hash)?.scrollIntoView())
    }
    
   return (
    <nav>
      <a className="brand" href="#top" onClick={e => go(e, '#top', 0)}>Grayson Hex</a>
      {LINKS.map(([hash, label], i) => (
        <a key={hash} href={hash} onClick={e => go(e, hash, i + 1)}>{label}</a>
      ))}
      <a className="cv" href={ME.cv} target="_blank" rel="noopener">CV ↗</a>
      <button id="th" onClick={() => setLight(v => !v)}
        aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}>◐</button>
    </nav>
  )
}
