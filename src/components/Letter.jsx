import { useEffect, useRef } from 'react'
import { reduced } from '../lib/motion'

const HEX = '0123456789ABCDEF'

// Một chữ cái "giải mã" từ ký tự hex ngẫu nhiên về chữ thật
export default function Letter({ char, ticks, onState }) {
  const ref = useRef(null)
  const timer = useRef(0)

  const scramble = total => {
    let t = 0
    clearInterval(timer.current)
    onState?.(false)
    timer.current = setInterval(() => {
      if (++t < total && !reduced) ref.current.textContent = HEX[Math.random() * 16 | 0]
      else {
        ref.current.textContent = char
        onState?.(true)
        clearInterval(timer.current)
      }
    }, 50)
  }

  useEffect(() => {
    document.fonts.load('900 100px Anybody').finally(() => {
      const el = ref.current
      if (!el) return
      // khoá bề ngang để chữ không giật khi đổi ký tự
      el.style.width = el.offsetWidth / parseFloat(getComputedStyle(el).fontSize) + 'em'
      scramble(ticks)
    })
    return () => clearInterval(timer.current)
  }, [])

  return<span ref={ref} aria-hidden="true" onPointerEnter={() => scramble(9)}>{char}</span>
}