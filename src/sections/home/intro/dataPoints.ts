import type { Box, PondSurface } from './pixelPond'

/**
 * Data-points name: "Eric Lu" drawn by a few thousand dots. They arrive along route-like
 * traces (a nod to GPS points), scatter away from the cursor and settle back, and points
 * the cursor touches light up purple for a moment. On the pond, ripples make them wobble.
 */
type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; delay: number; heat: number; accent: boolean }

const COLORS = {
  light: { ink: '#141218', accent: '#7c3aed', trace: '#e4e0ee' },
  dark: { ink: '#f4f2fa', accent: '#a78bfa', trace: '#2e2940' },
}
const FONT = `'Geist Variable', ui-sans-serif, system-ui, -apple-system, sans-serif`

export type Points = { stop(): void; /** Where the name sits, in css px relative to the canvas. */ bounds(): Box | null }

export function startPoints(canvas: HTMLCanvasElement, reduced: boolean, pond?: PondSurface): Points {
  let ctx: CanvasRenderingContext2D | null = null
  try { ctx = canvas.getContext('2d') } catch { /* no canvas (tests) */ }
  if (!ctx || typeof ResizeObserver === 'undefined') return { stop() {}, bounds: () => null }
  const pen = ctx
  let dots: Dot[] = [], width = 0, height = 0, size = 2, raf = 0, start = 0, box: Box | null = null, settled = false
  let routes: { x: number; y: number }[][] = []
  const pointer = { x: -1e4, y: -1e4 }

  function build() {
    const bounds = canvas.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    width = bounds.width; height = bounds.height
    const dpr = Math.min(2, devicePixelRatio || 1)
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr)
    pen.setTransform(dpr, 0, 0, dpr, 0, 0)
    // Render the name off-screen, then sample it on a grid.
    const font = Math.min(width * (width < 640 ? .27 : .24), height * .34, 320)
    const off = document.createElement('canvas'); off.width = Math.ceil(width); off.height = Math.ceil(height)
    const o = off.getContext('2d')!
    o.font = `700 ${font}px ${FONT}`
    o.textAlign = 'center'; o.textBaseline = 'middle'
    o.fillText('Eric Lu', width / 2, height * (width < 640 ? .28 : .33))
    const data = o.getImageData(0, 0, off.width, off.height).data
    const gap = Math.max(4, Math.round(font / 40))
    size = Math.max(1.5, gap * .55)
    // The dots start on a few curved "routes" unless this is a rebuild after the intro already played.
    const fromRoutes = !reduced && !settled
    routes = fromRoutes ? Array.from({ length: 6 }, () => {
      const y0 = Math.random() * height, y1 = Math.random() * height, bend = (Math.random() - .5) * height * .8
      return Array.from({ length: 40 }, (_, k) => { const t = k / 39; return { x: t * width, y: y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * bend } })
    }) : []
    dots = []
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    for (let y = 0; y < off.height; y += gap) for (let x = 0; x < off.width; x += gap) {
      if (data[(y * off.width + x) * 4 + 3] < 128) continue
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y)
      const route = routes.length ? routes[Math.floor(Math.random() * routes.length)] : null
      const p = route ? route[Math.floor(Math.random() * route.length)] : { x, y }
      const jitter = route ? 14 : 0
      dots.push({ hx: x, hy: y, x: p.x + (Math.random() - .5) * jitter, y: p.y + (Math.random() - .5) * jitter, vx: 0, vy: 0, delay: route ? 300 + Math.random() * 900 : 0, heat: 0, accent: Math.random() < .07 })
    }
    box = dots.length ? { x: x0, y: y0, width: x1 - x0, height: y1 - y0 } : null
    start = performance.now()
    if (!fromRoutes) start -= 1e4
    settled = true
  }

  function draw(now: number) {
    const colors = document.documentElement.dataset.theme === 'dark' ? COLORS.dark : COLORS.light
    pen.clearRect(0, 0, width, height)
    // The routes fade out as the dots leave them.
    const traceAlpha = Math.max(0, 1 - (now - start) / 1800)
    if (traceAlpha > 0 && routes.length) {
      pen.globalAlpha = traceAlpha; pen.strokeStyle = colors.trace; pen.lineWidth = 1.5
      for (const r of routes) { pen.beginPath(); r.forEach((p, k) => k ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y)); pen.stroke() }
      pen.globalAlpha = 1
    }
    for (const pass of [0, 1, 2]) {
      pen.fillStyle = pass === 0 ? colors.ink : colors.accent
      for (const d of dots) {
        const lit = d.heat > .25 || d.accent
        if (pass === 0 && lit) continue
        if (pass === 1 && !(d.accent && d.heat <= .25)) continue
        if (pass === 2 && d.heat <= .25) continue
        if (pass === 2) pen.globalAlpha = Math.min(1, .4 + d.heat)
        pen.fillRect(d.x - size / 2, d.y - size / 2, size, size)
      }
      pen.globalAlpha = 1
    }
  }

  function loop(now: number) {
    const elapsed = now - start, reach = 110, reach2 = reach * reach
    for (const d of dots) {
      // Passing ripples make the letters wobble slightly; the name stays readable.
      if (pond) { const water = pond.push(d.x, d.y); d.vx += water.x * .3; d.vy += water.y * .3 }
      if (elapsed > d.delay) { d.vx += (d.hx - d.x) * .05; d.vy += (d.hy - d.y) * .05 }
      const dx = d.x - pointer.x, dy = d.y - pointer.y, dist2 = dx * dx + dy * dy
      if (dist2 < reach2) {
        const dist = Math.sqrt(dist2) || 1, push = (1 - dist / reach) * 2.6
        d.vx += dx / dist * push; d.vy += dy / dist * push
        d.heat = 1
      }
      d.vx *= .82; d.vy *= .82
      d.x += d.vx; d.y += d.vy
      d.heat *= .975
    }
    draw(now)
    raf = requestAnimationFrame(loop)
  }

  const section = canvas.parentElement!
  const local = (event: PointerEvent) => { const b = canvas.getBoundingClientRect(); return { x: event.clientX - b.left, y: event.clientY - b.top } }
  const onMove = (event: PointerEvent) => { if (event.pointerType === 'mouse') Object.assign(pointer, local(event)) }
  const onLeave = () => { pointer.x = pointer.y = -1e4 }
  const onDown = (event: PointerEvent) => {
    if ((event.target as HTMLElement).closest('a, button')) return
    const p = local(event)
    for (const d of dots) {
      const dx = d.x - p.x, dy = d.y - p.y, dist = Math.hypot(dx, dy) || 1
      if (dist < 220) { const push = (1 - dist / 220) * 24; d.vx += dx / dist * push; d.vy += dy / dist * push; d.heat = 1 }
    }
  }
  let onScreen = true
  const onVisibility = () => { cancelAnimationFrame(raf); if (!document.hidden && onScreen && !reduced) raf = requestAnimationFrame(loop) }
  const screenWatch = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; onVisibility() })
  const themeWatch = new MutationObserver(() => { if (reduced) draw(performance.now()) })
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  build()
  // Rebuild once the site font has loaded, so the dots trace the right letter shapes.
  let alive = true
  // If it arrives during the opening, the routes replay with the right shapes; later, the dots just move.
  document.fonts?.ready.then(() => { if (!alive) return; settled = performance.now() - start > 400; build(); if (reduced) draw(performance.now()) })
  const observer = new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect()
    if (r.width === width && r.height === height) return
    build(); if (reduced) draw(performance.now())
  })
  observer.observe(canvas)
  if (reduced) draw(performance.now())
  else {
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    section.addEventListener('pointerdown', onDown)
    document.addEventListener('visibilitychange', onVisibility)
    screenWatch?.observe(section)
    raf = requestAnimationFrame(loop)
  }
  return {
    bounds: () => box,
    stop() {
      alive = false
      cancelAnimationFrame(raf); observer.disconnect(); screenWatch?.disconnect(); themeWatch.disconnect()
      section.removeEventListener('pointermove', onMove); section.removeEventListener('pointerleave', onLeave); section.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}
