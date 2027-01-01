import { useEffect } from 'react'
import { reduced } from '../lib/motion'

const R = 32 // bán kính một ô lục giác

export function useHoneycomb(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    const box = canvas.parentElement
    const ctx = canvas.getContext('2d')
    let W, H, cells = [], waves = [], mouse = null, raf = 0

    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1)
      const w = Math.sqrt(3) * R
      W = box.clientWidth
      H = box.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cells = []
      for (let j = 0; j * 1.5 * R < H + R; j++)
        for (let i = 0; i * w < W + w; i++)
          cells.push({ x: i * w + (j % 2) * w / 2, y: j * 1.5 * R, glow: 0 })
    }

    const paint = () => {
      ctx.clearRect(0, 0, W, H)
      if (Math.random() < .1) cells[Math.random() * cells.length | 0].glow = 1
      waves = waves.filter(v => (v.t += 11) < W + H)
      for (const c of cells) {
        c.glow *= .95
        let g = c.glow
        if (mouse) g = Math.max(g, 1 - Math.hypot(c.x - mouse.x, c.y - mouse.y) / 200)
        for (const v of waves) g = Math.max(g, 1 - Math.abs(Math.hypot(c.x - v.x, c.y - v.y) - v.t) / 50)
        ctx.beginPath()
        for (let k = 0; k < 6; k++) {
          const a = Math.PI / 3 * k + Math.PI / 6
          ctx.lineTo(c.x + (R - 2) * Math.cos(a), c.y + (R - 2) * Math.sin(a))
        }
        ctx.closePath()
        const hue = 180 + c.x / W * 110
        ctx.strokeStyle = `hsl(${hue} 100% 65% /${.09 + g * .8})`
        ctx.stroke()
        if (g > .2) {
          ctx.fillStyle = `hsl(${hue} 100% 55% /${g * .22})`
          ctx.fill()
        }
      }
    }

    const loop = () => {
      if (scrollY < H) paint() // ra khỏi màn hình thì không vẽ cho đỡ tốn máy
      raf = requestAnimationFrame(loop)
    }
    const at = e => {
      const b = box.getBoundingClientRect()
      return { x: e.clientX - b.left, y: e.clientY - b.top }
    }
    const move = e => { mouse = at(e) }
    const leave = () => { mouse = null }
    const down = e => waves.push({ ...at(e), t: 0 })
    const resize = () => { size(); if (reduced) paint() }

    box.addEventListener('pointermove', move)
    box.addEventListener('pointerleave', leave)
    box.addEventListener('pointerdown', down)
    addEventListener('resize', resize)
    size()
    if (reduced) paint()
    else loop()

    return () => {
      cancelAnimationFrame(raf)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', leave)
      box.removeEventListener('pointerdown', down)
      removeEventListener('resize', resize)
    }
  }, [canvasRef])
}