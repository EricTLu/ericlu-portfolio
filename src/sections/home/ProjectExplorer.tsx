import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { assetUrl } from '../../content/assetUrl'
import { ProjectLink } from '../../components/projects/ProjectLink'
import { ProjectVisual } from '../../components/projects/ProjectVisual'
import { projects, type Shot } from '../../content/projects'

const ease = [.22, 1, .36, 1] as const

/**
 * Projects as an explorer: every project is one click (or hover, or arrow key) away, its screens
 * can be flipped through, and the case study is linked right there. Nothing waits on scrolling.
 */
export function ProjectExplorer() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [screen, setScreen] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const hover = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(hover.current), [])
  // On phones the project list is a horizontal row: keep the selected project in view (without scrolling the page).
  useEffect(() => {
    const tab = tabs.current[index], row = tab?.parentElement
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' })
  }, [index, reduced])

  const project = projects[index]
  const shots = [project.cover, ...project.gallery].filter((shot): shot is Shot => !!shot)
  const shot = shots[screen] ?? null
  const select = (next: number) => { if (next !== index) { setIndex(next); setScreen(0) } }
  const onKey = (event: KeyboardEvent, i: number) => {
    const last = projects.length - 1
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const target = (next + projects.length) % projects.length
    select(target)
    tabs.current[target]?.focus()
  }
  const slide = (distance: number) => reduced ? { opacity: 0 } : { opacity: 0, x: distance }

  return <div className="explorer">
    <div className="explorer-list" role="tablist" aria-label="Projects" aria-orientation="vertical">
      {projects.map((item, i) => <button key={item.slug} ref={el => { tabs.current[i] = el }} type="button" role="tab"
        id={`explorer-tab-${item.slug}`} aria-selected={i === index} aria-controls="explorer-panel" tabIndex={i === index ? 0 : -1}
        className="explorer-tab" onClick={() => select(i)} onKeyDown={event => onKey(event, i)}
        onPointerEnter={event => { if (event.pointerType === 'mouse') { window.clearTimeout(hover.current); hover.current = window.setTimeout(() => select(i), 140) } }}
        onPointerLeave={() => window.clearTimeout(hover.current)}>
        {i === index && <motion.span layoutId="explorer-marker" className="explorer-marker" transition={{ duration: reduced ? 0 : .35, ease }} />}
        <span className="explorer-num">{String(i + 1).padStart(2, '0')}</span>
        <span className="explorer-name">{item.title}</span>
        <span className="explorer-meta">{item.context} · {item.period}</span>
      </button>)}
    </div>

    <div className="explorer-panel" role="tabpanel" id="explorer-panel" aria-labelledby={`explorer-tab-${project.slug}`}>
      <div className="explorer-media">
        <div className="explorer-stage">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.figure key={`${project.slug}-${screen}`} className={`explorer-shot${shot?.format === 'mobile' ? ' is-mobile' : ''}`}
              initial={slide(28)} animate={{ opacity: 1, x: 0 }} exit={slide(-28)} transition={{ duration: reduced ? 0 : .4, ease }}>
              {shot ? <img src={assetUrl(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} decoding="async" /> : <ProjectVisual project={project} />}
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="explorer-media-bar">
          <p className="explorer-caption" aria-live="polite">{shot?.caption ?? `${project.coverMark}: ${project.tech.slice(0, 3).join(', ')}`}</p>
          {shots.length > 1 && <div className="explorer-thumbs" role="group" aria-label={`${project.title} screens`}>
            {shots.map((item, k) => <button key={item.src} type="button" aria-pressed={k === screen} aria-label={`Screen ${k + 1} of ${shots.length}: ${item.caption}`} onClick={() => setScreen(k)}>
              <img src={assetUrl(item.src)} alt="" loading="lazy" decoding="async" />
            </button>)}
          </div>}
        </div>
      </div>

      {/* The old summary leaves at once (so it is never read twice); the new one fades up. */}
      <motion.div key={project.slug} className="explorer-copy"
          initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : .35, ease }}>
          <p className="explorer-context">{project.context} · {project.period}</p>
          <h3>{project.title}</h3>
          <p className="explorer-summary">{project.summary}</p>
          <p className="explorer-problem"><strong>The problem.</strong> {project.problem}</p>
          <p className="explorer-tech">{project.tech.join(' · ')}</p>
          <div className="explorer-actions">
            <ProjectLink className="explorer-cta" to={`/projects/${project.slug}`}>Read the case study <span aria-hidden="true">→</span></ProjectLink>
            {project.links.map(link => <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}
          </div>
        </motion.div>
    </div>
  </div>
}
