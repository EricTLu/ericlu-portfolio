/**
 * Pixel pond: a wave simulation drawn on purpose as chunky,
 * dithered pixels in a few shades of purple on white, with pixel koi that follow the cursor
 * and eat food you drop by clicking.
 */
type Rgb = readonly [number, number, number]
const hex = (value: string): Rgb => [parseInt(value.slice(1, 3), 16), parseInt(value.slice(3, 5), 16), parseInt(value.slice(5, 7), 16)]

type Palette = { water: Rgb[]; pad: Rgb; rim: Rgb; shadow: Rgb; food: Rgb; fish: [Rgb, Rgb, Rgb, Rgb][] }
const palette = (water: string[], pad: string, rim: string, shadow: string, food: string, fish: string[][]): Palette => ({
  water: water.map(hex), pad: hex(pad), rim: hex(rim), shadow: hex(shadow), food: hex(food),
  fish: fish.map(colors => colors.map(hex) as [Rgb, Rgb, Rgb, Rgb]),
})
// Water shades run from trough to crest; index 1 is still water and matches the page background.
// Each koi is [body, patch, fin, eye].
const LIGHT = palette(['#f1eefa', '#fbfaff', '#ebe5fe', '#cfc2fd', '#9f7bf7', '#6d28d9'], '#e9e5f3', '#d3cae9', '#e2dafb', '#2a2433',
  [['#17141c', '#7c3aed', '#4b4458', '#ffffff'], ['#7c3aed', '#fbfaff', '#c4b5fd', '#17141c']])
const DARK = palette(['#0b0a10', '#0f0d14', '#1c1730', '#30265a', '#6a4fc4', '#a78bfa'], '#1d1a28', '#2b2540', '#15121d', '#efeafb',
  [['#f4f2fa', '#8b5cf6', '#a9a3b8', '#0f0d14'], ['#8b5cf6', '#0f0d14', '#4c3a8a', '#f4f2fa']])
const isDark = () => document.documentElement.dataset.theme === 'dark'
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - .5)
const MARGIN = 30
const DAMPING = .978

type Fish = {
  spine: { x: number; y: number }[]
  angle: number
  speed: number
  look: number
  patches: Set<number>
  wander: { x: number; y: number }
  wanderAt: number
  offset: { x: number; y: number }
}
type Food = { x: number; y: number; born: number; vx: number; vy: number }

/** What the pond shares with a layer drawn over it, in css px. */
export type PondSurface = {
  /** Which way the water surface pushes at a point (downhill), roughly -2..2 per axis. */
  push(x: number, y: number): { x: number; y: number }
  /** A few points along each koi's body. */
  bodies(): { x: number; y: number }[]
}

export type Box = { x: number; y: number; width: number; height: number }
export type PondOptions = {
  pads?: 'right' | 'edges'
  /** Areas the koi stay out of (css px, relative to the canvas), such as the name and the text. */
  avoid?: () => (Box | null)[]
}

export function startPond(canvas: HTMLCanvasElement, reduced: boolean, options: PondOptions = {}) {
  let ctx: CanvasRenderingContext2D | null = null
  try { ctx = canvas.getContext('2d') } catch { /* no canvas (tests) */ }
  if (!ctx || typeof ResizeObserver === 'undefined') return { stop() {}, surface: { push: () => ({ x: 0, y: 0 }), bodies: () => [] } }
  const pen = ctx
  let P = LIGHT
  let px = 8, gw = 0, gh = 0, W = 0, H = 0
  let current = new Float32Array(0), previous = new Float32Array(0), damping = new Float32Array(0)
  let image: ImageData
  let frame = 0, raf = 0
  const pointer = { x: 0, y: 0, movedAt: -1e9, lastDropX: -99, lastDropY: -99 }
  const food: Food[] = []
  let pads: { x: number; y: number; r: number; notch: number }[] = []
  let fish: Fish[] = []

  const makeFish = (x: number, y: number, angle: number, look: number, patches: number[], offset: { x: number; y: number }): Fish => ({
    spine: Array.from({ length: 13 }, (_, i) => ({ x: x - Math.cos(angle) * i * 1.5, y: y - Math.sin(angle) * i * 1.5 })),
    angle, speed: .15,
    look,
    patches: new Set(patches), wander: { x, y }, wanderAt: 0, offset,
  })

  function resize() {
    const { width, height } = canvas.getBoundingClientRect()
    px = width < 640 ? 6 : 8
    gw = Math.ceil(width / px); gh = Math.ceil(height / px)
    W = gw + MARGIN * 2; H = gh + MARGIN * 2
    current = new Float32Array(W * H); previous = new Float32Array(W * H); damping = new Float32Array(W * H)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
      const t = Math.max(0, 1 - edge / MARGIN)
      damping[y * W + x] = DAMPING * (1 - .5 * t * t)
    }
    canvas.width = gw; canvas.height = gh
    image = pen.createImageData(gw, gh)
    // Lily pads sit on the right, away from the text.
    const right = gw < 90 ? .55 : .62
    const layout = options.pads === 'edges'
      ? [[.06, .2, 5], [.94, .16, 6], [.9, .62, 4.5], [.08, .78, 6.5], [.97, .9, 5], [.3, .94, 3.5]]
      : [[right + .08, .22, 6], [right + .26, .38, 4.5], [right + .04, .72, 5], [right + .3, .8, 7], [right - .05, .48, 3.5]]
    pads = layout
      .map(([u, v, r], i) => ({ x: u * gw, y: v * gh, r: r * (gw < 90 ? .8 : 1), notch: i * 1.7 + .6 }))
    if (!fish.length) fish = [
      makeFish(gw * (options.pads === 'edges' ? .1 : .7), gh * .55, Math.PI * (options.pads === 'edges' ? 1.5 : .9), 0, [2, 3, 6, 7, 8], { x: 0, y: 0 }),
      makeFish(gw * (options.pads === 'edges' ? .9 : .8), gh * .3, Math.PI * (options.pads === 'edges' ? .5 : 1.2), 1, [1, 4, 5, 9], { x: -7, y: 5 }),
    ]
  }

  function drop(gx: number, gy: number, radius: number, strength: number) {
    const cx = Math.round(gx) + MARGIN, cy = Math.round(gy) + MARGIN, r = Math.max(1, Math.round(radius))
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const x = cx + dx, y = cy + dy
      if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) continue
      const d = Math.hypot(dx, dy) / r
      if (d < 1) current[y * W + x] += strength * (Math.cos(d * Math.PI) + 1) / 2
    }
  }

  function step() {
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x
      previous[i] = ((current[i - 1] + current[i + 1] + current[i - W] + current[i + W]) / 2 - previous[i]) * damping[i]
    }
    const swap = current; current = previous; previous = swap
  }

  const set = (x: number, y: number, c: Rgb) => {
    x = Math.floor(x); y = Math.floor(y)
    if (x < 0 || y < 0 || x >= gw || y >= gh) return
    const o = (y * gw + x) * 4
    image.data[o] = c[0]; image.data[o + 1] = c[1]; image.data[o + 2] = c[2]; image.data[o + 3] = 255
  }
  const disc = (cx: number, cy: number, r: number, c: Rgb) => {
    for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      if ((x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r) set(x, y, c)
    }
  }

  function drawWater() {
    const d = image.data
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      const i = (y + MARGIN) * W + x + MARGIN
      // Height plus slope lit from the upper left, quantized through an ordered dither: crisp pixel bands.
      const v = current[i] * .6 + (current[i - 1] - current[i + 1] + current[i - W] - current[i + W]) * .9
      const level = Math.max(0, Math.min(P.water.length - 1, Math.round(v / .55 + BAYER[(y & 3) * 4 + (x & 3)] * .95) + 1))
      const c = P.water[level], o = (y * gw + x) * 4
      d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255
    }
  }

  const BODY = [1.5, 1.9, 2.1, 2.1, 2, 1.85, 1.65, 1.4, 1.15, .9, .7, .55, .45].map(r => r * 1.3)
  function drawFish(f: Fish, t: number) {
    const s = f.spine, [body, patch, fin, eye] = P.fish[f.look]
    for (let i = s.length - 1; i >= 0; i--) disc(s[i].x + 1, s[i].y + 1.3, BODY[i], P.shadow)
    const dirAt = (i: number) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)]; const l = Math.hypot(a.x - b.x, a.y - b.y) || 1; return { x: (a.x - b.x) / l, y: (a.y - b.y) / l } }
    // Pectoral fins flap; the tail fans from side to side.
    const flap = Math.sin(t * .18) * .5
    { const d = dirAt(3), n = { x: -d.y, y: d.x }, p = s[3]
      for (const side of [-1, 1]) disc(p.x + n.x * side * (2.4 + flap) - d.x * .8, p.y + n.y * side * (2.4 + flap) - d.y * .8, 1.1, fin) }
    { const last = s.length - 1, d = dirAt(last), n = { x: -d.y, y: d.x }, p = s[last], wag = Math.sin(t * .22) * .8
      for (const side of [-1, 1]) for (let k = 1; k <= 3; k++) disc(p.x - d.x * k * .9 + n.x * (side * k * .7 + wag), p.y - d.y * k * .9 + n.y * (side * k * .7 + wag), .75, fin) }
    for (let i = s.length - 1; i >= 0; i--) disc(s[i].x, s[i].y, BODY[i], f.patches.has(i) ? patch : body)
    const d = dirAt(0), n = { x: -d.y, y: d.x }
    for (const side of [-1, 1]) set(s[0].x + d.x * .6 + n.x * side * .9, s[0].y + d.y * .6 + n.y * side * .9, eye)
  }

  function drawPads() {
    for (const p of pads) {
      disc(p.x, p.y, p.r + .6, P.rim)
      disc(p.x, p.y, p.r, P.pad)
      // A wedge cut out of each pad.
      for (let k = 0; k < p.r * 2; k++) {
        const r = k / 2
        for (let w = -1; w <= 1; w++) {
          const a = p.notch + w * .22 * (1 - r / (p.r + 1))
          set(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, P.water[1])
        }
      }
    }
  }

  // Keep-out zones in grid cells, padded so a koi's whole body stays clear.
  const zones = () => (options.avoid?.() ?? []).filter((box): box is Box => !!box)
    .map(box => ({ x0: box.x / px - 3, y0: box.y / px - 3, x1: (box.x + box.width) / px + 3, y1: (box.y + box.height) / px + 3 }))
  type Zone = ReturnType<typeof zones>[number]
  const inside = (p: { x: number; y: number }, z: Zone) => p.x > z.x0 && p.x < z.x1 && p.y > z.y0 && p.y < z.y1
  /** The nearest point just outside a zone. */
  const exit = (p: { x: number; y: number }, z: Zone) => {
    const options = [{ x: z.x0 - 1, y: p.y, d: p.x - z.x0 }, { x: z.x1 + 1, y: p.y, d: z.x1 - p.x }, { x: p.x, y: z.y0 - 1, d: p.y - z.y0 }, { x: p.x, y: z.y1 + 1, d: z.y1 - p.y }]
    const best = options.sort((a, b) => a.d - b.d)[0]
    return { x: best.x, y: best.y }
  }
  const outside = (p: { x: number; y: number }, all: Zone[]) => { for (const z of all) if (inside(p, z)) return exit(p, z); return p }

  function moveFish(f: Fish, t: number, now: number, all: Zone[]) {
    const head = f.spine[0]
    let target: { x: number; y: number } | null = null, urgent = false
    let best = Infinity
    for (const pellet of food) { const dist = Math.hypot(pellet.x - head.x, pellet.y - head.y); if (dist < best) { best = dist; target = pellet; urgent = true } }
    if (!target && now - pointer.movedAt < 1600) { target = { x: pointer.x / px + f.offset.x, y: pointer.y / px + f.offset.y }; urgent = true }
    if (!target) {
      if (now > f.wanderAt || Math.hypot(f.wander.x - head.x, f.wander.y - head.y) < 3) {
        for (let tries = 0; tries < 12; tries++) {
          f.wander = options.pads === 'edges' ? { x: gw * (.06 + Math.random() * .88), y: gh * (.08 + Math.random() * .84) } : { x: gw * (.45 + Math.random() * .5), y: gh * (.15 + Math.random() * .7) }
          if (!all.some(z => inside(f.wander, z))) break
        }
        f.wanderAt = now + 4000 + Math.random() * 4000
      }
      target = f.wander
    }
    target = outside(target, all)
    // Looking a little ahead: if the koi is about to swim into a keep-out zone, it turns away hard.
    const ahead = { x: head.x + Math.cos(f.angle) * 7, y: head.y + Math.sin(f.angle) * 7 }
    const blocked = all.find(z => inside(ahead, z) || inside(head, z))
    if (blocked) target = exit(inside(head, blocked) ? head : ahead, blocked)
    const tx = Math.max(3, Math.min(gw - 3, target.x)), ty = Math.max(3, Math.min(gh - 3, target.y))
    const dist = Math.hypot(tx - head.x, ty - head.y)
    let diff = Math.atan2(ty - head.y, tx - head.x) - f.angle
    diff = Math.atan2(Math.sin(diff), Math.cos(diff))
    const turn = blocked ? .14 : .07
    f.angle += Math.max(-turn, Math.min(turn, diff)) + Math.sin(t * .09) * .015
    const want = urgent ? Math.min(.42, .08 + dist * .03) : .13
    f.speed += (want - f.speed) * .05
    head.x += Math.cos(f.angle) * f.speed; head.y += Math.sin(f.angle) * f.speed
    for (let i = 1; i < f.spine.length; i++) {
      const a = f.spine[i - 1], b = f.spine[i], l = Math.hypot(b.x - a.x, b.y - a.y) || 1
      b.x = a.x + (b.x - a.x) / l * 1.5; b.y = a.y + (b.y - a.y) / l * 1.5
    }
    for (let k = food.length - 1; k >= 0; k--) if (Math.hypot(food[k].x - head.x, food[k].y - head.y) < 1.8) { drop(food[k].x, food[k].y, 2, 2.2); food.splice(k, 1) }
    if (frame % 4 === 0) drop(head.x, head.y, 2, .35 + f.speed * 1.4)
  }

  function render() {
    P = isDark() ? DARK : LIGHT
    drawWater()
    for (const f of fish) drawFish(f, frame)
    drawPads()
    for (const pellet of food) set(pellet.x, pellet.y, P.food)
    pen.putImageData(image, 0, 0)
  }

  let nextRain = 0
  function loop(now: number) {
    frame++
    if (now > nextRain) { drop(Math.random() * gw, Math.random() * gh, 2, 2.4); nextRain = now + 1800 + Math.random() * 2800 }
    for (let k = food.length - 1; k >= 0; k--) {
      const pellet = food[k]
      pellet.x += pellet.vx; pellet.y += pellet.vy; pellet.vx *= .96; pellet.vy *= .96
      if (frame % 10 === 0) Object.assign(pellet, outside(pellet, zones()))
      if (now - pellet.born > 12000) food.splice(k, 1)
    }
    const all = zones()
    for (const f of fish) moveFish(f, frame, now, all)
    step()
    render()
    raf = requestAnimationFrame(loop)
  }

  const local = (event: PointerEvent) => { const b = canvas.getBoundingClientRect(); return { x: event.clientX - b.left, y: event.clientY - b.top } }
  const section = canvas.parentElement!
  const onMove = (event: PointerEvent) => {
    const { x, y } = local(event)
    pointer.x = x; pointer.y = y; pointer.movedAt = performance.now()
    if (Math.hypot(x - pointer.lastDropX, y - pointer.lastDropY) > px * 2) { drop(x / px, y / px, 2, 1.6); pointer.lastDropX = x; pointer.lastDropY = y }
  }
  const onDown = (event: PointerEvent) => {
    if ((event.target as HTMLElement).closest('a, button')) return
    const { x, y } = local(event), gx = x / px, gy = y / px
    drop(gx, gy, 3, 6)
    // Food that lands on the name or text floats out to its edge, where the koi can reach it.
    const all = zones()
    for (let k = 0; k < 6; k++) {
      const a = Math.random() * Math.PI * 2, s = .1 + Math.random() * .25, spot = outside({ x: gx + Math.cos(a) * 2, y: gy + Math.sin(a) * 2 }, all)
      food.push({ x: spot.x, y: spot.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, born: performance.now() })
    }
    if (food.length > 30) food.splice(0, food.length - 30)
    pointer.movedAt = -1e9
  }
  // Runs only while the pond is on screen and the tab is visible.
  let onScreen = true
  const onVisibility = () => { cancelAnimationFrame(raf); if (!document.hidden && onScreen && !reduced) raf = requestAnimationFrame(loop) }
  const screenWatch = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; onVisibility() })
  // Repaint the still pond when the theme changes under reduced motion.
  const themeWatch = new MutationObserver(() => { if (reduced) render() })
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  resize()
  const observer = new ResizeObserver(() => { resize(); if (reduced) render() })
  observer.observe(canvas)
  if (reduced) {
    // Still water: a couple of frozen rings and resting koi, no animation.
    drop(gw * .75, gh * .4, 3, 8); for (let k = 0; k < 26; k++) step()
    render()
  } else {
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerdown', onDown)
    document.addEventListener('visibilitychange', onVisibility)
    screenWatch?.observe(section)
    raf = requestAnimationFrame(loop)
  }
  const surface: PondSurface = {
    push(x, y) {
      const gx = Math.floor(x / px), gy = Math.floor(y / px)
      if (gx < 1 || gy < 1 || gx >= gw - 1 || gy >= gh - 1) return { x: 0, y: 0 }
      const i = (gy + MARGIN) * W + gx + MARGIN
      return { x: (current[i - 1] - current[i + 1]) / 2, y: (current[i - W] - current[i + W]) / 2 }
    },
    bodies: () => fish.flatMap(f => [0, 3, 6, 9].map(k => ({ x: f.spine[k].x * px, y: f.spine[k].y * px }))),
  }
  const stop = () => {
    cancelAnimationFrame(raf); observer.disconnect(); screenWatch?.disconnect(); themeWatch.disconnect()
    section.removeEventListener('pointermove', onMove); section.removeEventListener('pointerdown', onDown)
    document.removeEventListener('visibilitychange', onVisibility)
  }
  return { stop, surface }
}
