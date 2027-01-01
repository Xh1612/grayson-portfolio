import { useEffect } from 'react'
import { reduced, SOFT } from '../lib/motion'

const END = { transform: 'none', opacity: 1, clipPath: 'inset(-30% -30% -30% -30%)' }

function play(el, from, options) {
  const to = Object.fromEntries(Object.keys(from).map(k => [k, END[k]]))
  el.animate([from, to], { duration: 900, easing: SOFT, fill: 'backwards', ...options })
}

function reveal(el, delay) {
  const letters = el.querySelectorAll('.ch')
  if (el.matches('.pj-share')) play(el, { clipPath: 'inset(0 100% 0 0)' }, { delay })
  if (letters.length) {
    letters.forEach((c, i) => play(c, { transform: 'translateY(130%)' }, { delay: delay + i * 26 }))
  } else if (el.matches('table')) {
    [...el.rows].forEach((row, i) => [...row.cells].forEach(cell =>
      play(cell, { opacity: 0, transform: 'translateX(-24px)' }, { delay: delay + i * 80 })))
  } else if (el.matches('.crumb')) {
    play(el, { clipPath: 'inset(0 100% 0 0)' }, { delay, duration: 700, easing: 'steps(28)' })
  } else {
    play(el, { transform: 'translateY(70%)', opacity: 0 }, { delay })
  }
}

// Ẩn các phần tử khớp selector, cái nào cuộn vào màn hình thì cho hiện
export function useReveal(ref, selector, { scroller, delay = 0 } = {}) {
  useEffect(() => {
    if (reduced) return
    const els = ref.current.querySelectorAll(selector)
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target)
        e.target.style.opacity = ''
        reveal(e.target, 120 + i * 80)
      })
    }, { root: scroller?.current ?? null })
    els.forEach(el => { el.style.opacity = 0 })
    const timer = setTimeout(() => els.forEach(el => io.observe(el)), delay)
    return () => {
      clearTimeout(timer)
      io.disconnect()
      els.forEach(el => { el.style.opacity = '' })
    }
  }, [ref, selector, scroller, delay])
}
