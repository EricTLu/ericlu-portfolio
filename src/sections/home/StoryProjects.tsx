import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { assetUrl } from '../../content/assetUrl'
import { ProjectLink } from '../../components/projects/ProjectLink'
import { ProjectVisual } from '../../components/projects/ProjectVisual'
import { projects, type Project, type Shot } from '../../content/projects'

/** Each project is told in three steps: what it is, the problem, and what I built. */
const STEPS = ['intro', 'problem', 'built'] as const
type StepName = typeof STEPS[number]
const shotFor = (project: Project, step: number): Shot | null => {
  const shots = [project.cover, ...project.gallery].filter((shot): shot is Shot => !!shot)
  return shots[step] ?? shots[0] ?? null
}

function StepVisual({ project, step }: { project: Project; step: number }) {
  const shot = shotFor(project, step)
  if (!shot) return <ProjectVisual project={project} />
  return <figure className={`story-shot${shot.format === 'mobile' ? ' story-shot-mobile' : ''}`}>
    <img src={assetUrl(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
    <figcaption>{shot.caption}</figcaption>
  </figure>
}

function StepBody({ project, name }: { project: Project; name: StepName }) {
  if (name === 'intro') return <>
    <p className="story-context">{project.context} · {project.period}</p>
    <h3 id={`story-title-${project.slug}`}>{project.title}</h3>
    <p className="story-lead">{project.summary}</p>
    <p className="story-tech">{project.tech.join(' · ')}</p>
  </>
  if (name === 'problem') return <><h4>The problem</h4><p>{project.problem}</p></>
  return <>
    <h4>What I did</h4>
    <ul className="story-list">{project.did.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>
    <ProjectLink className="story-cta" to={`/projects/${project.slug}`}>Read the case study <span aria-hidden="true">→</span></ProjectLink>
  </>
}

/**
 * Projects as a scroll story: the text scrolls in steps while a pinned stage beside it shows the
 * matching screen. The chapter list at the top of the stage jumps straight to any project, so
 * nothing waits on scrolling or animation. On phones the visuals sit inline instead.
 */
export function StoryProjects() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState({ slug: projects[0].slug, step: 0 })
  const steps = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = steps.current
    if (!root || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        const el = entry.target as HTMLElement
        setActive({ slug: el.dataset.slug!, step: Number(el.dataset.step) })
      }
    }, { rootMargin: '-45% 0px -45% 0px' })
    root.querySelectorAll('[data-step]').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  const current = projects.find(project => project.slug === active.slug)!

  return <div className="story">
    <div className="story-stage">
      <nav aria-label="Project chapters"><ol className="story-chapters">{projects.map((project, index) => <li key={project.slug}>
        <a href={`#story-${project.slug}`} aria-current={project.slug === active.slug ? 'step' : undefined}><span>{String(index + 1).padStart(2, '0')}</span>{project.title}</a>
      </li>)}</ol></nav>
      <div className="story-frame" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div key={`${active.slug}-${active.step}`} className="story-frame-item"
            initial={{ opacity: 0, scale: reduced ? 1 : .985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : .45, ease: [.22, 1, .36, 1] }}>
            <StepVisual project={current} step={active.step} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="story-progress" aria-hidden="true">{STEPS.map((name, index) => <span key={name} data-on={index <= active.step || undefined} />)}</div>
    </div>

    <div className="story-steps" ref={steps}>
      {projects.map(project => <article key={project.slug} id={`story-${project.slug}`} className="story-chapter" aria-labelledby={`story-title-${project.slug}`}>
        {STEPS.map((name, step) => <section key={name} className={`story-step story-step-${name}`} data-slug={project.slug} data-step={step}
          data-active={active.slug === project.slug && active.step === step || undefined}>
          <div className="story-inline-visual"><StepVisual project={project} step={step} /></div>
          <div className="story-body"><StepBody project={project} name={name} /></div>
        </section>)}
      </article>)}
    </div>
  </div>
}
