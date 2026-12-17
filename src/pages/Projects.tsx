import { assetUrl } from '../content/assetUrl'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { ProjectLink } from '../components/projects/ProjectLink'
import { ProjectVisual } from '../components/projects/ProjectVisual'
import { projects } from '../content/projects'

export function Projects() {
  const [params, setParams] = useSearchParams()
  const selected = Math.max(0, projects.findIndex(p => p.slug === params.get('project')))
  const project = projects[selected]
  const reduce = useReducedMotion()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  function select(index: number, focus = false) {
    setParams({ project: projects[index].slug }, { replace: true, preventScrollReset: true })
    if (focus) { tabs.current[index]?.focus(); tabs.current[index]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'instant' }) }
  }
  return <Container className="project-console" data-atmosphere={project.cover ? 'gallery' : 'type'}>
    <header className="console-heading"><h1 tabIndex={-1}>Projects</h1><p>Pick a project to preview it, then open the case study.</p></header>
    <div className="project-selector" role="tablist" aria-label="Choose a project" onKeyDown={event => {
      let next = selected
      if (event.key === 'ArrowRight') next = (selected + 1) % projects.length
      else if (event.key === 'ArrowLeft') next = (selected + projects.length - 1) % projects.length
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = projects.length - 1
      else return
      event.preventDefault(); select(next, true)
    }}>{projects.map((item, index) => <button key={item.slug} ref={node => { tabs.current[index] = node }} role="tab" type="button" id={`tab-${item.slug}`} aria-controls="project-stage" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => select(index)}>
      <span className="selector-cover">{item.cover ? <img src={assetUrl(item.cover.src)} alt="" width={item.cover.width} height={item.cover.height} /> : <span className="type-cover" aria-hidden="true">{item.coverMark}</span>}</span><span className="selector-title">{item.title}</span>
    </button>)}</div>
    <section id="project-stage" role="tabpanel" aria-labelledby={`tab-${project.slug}`} className="console-stage">
      <AnimatePresence mode="popLayout" initial={false}><motion.div className="console-scene" key={project.slug} initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0 } }} transition={{ duration: reduce ? 0 : .2, ease: 'easeOut' }}>
        <div className="console-art"><ProjectVisual project={project} eager /></div>
        <div className="console-copy"><p className="console-context">{project.context} · {project.period}</p><h2>{project.title}</h2><p className="console-summary">{project.summary}</p>
          <p className="console-tech">{project.tech.join(' / ')}</p>
          <div className="console-actions"><ProjectLink className="console-launch" to={`/projects/${project.slug}`} aria-label={`Explore ${project.title}`}>Explore Project <span aria-hidden="true">→</span></ProjectLink>{project.links.map(link => <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}</div>
        </div>
      </motion.div></AnimatePresence>
    </section>
  </Container>
}
