import { useState } from 'react'
import { ProjectLink } from '../../components/projects/ProjectLink'
import { projects } from '../../content/projects'
import { skills } from '../../content/portfolio'

type Selection = { kind: 'skill'; name: string } | { kind: 'project'; slug: string } | null

const usedIn = (skill: string) => projects.filter(project => project.tech.includes(skill))
const listJoin = (items: readonly string[]) => items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`

/**
 * Skills and projects as two linked views: pointing at (or selecting) a skill highlights the
 * projects that use it, and pointing at a project highlights its skills.
 */
export function SkillMap() {
  const [hovered, setHovered] = useState<Selection>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const active: Selection = hovered ?? (pinned ? { kind: 'skill', name: pinned } : null)

  const projectOn = (slug: string) => active?.kind === 'project' ? active.slug === slug
    : active?.kind === 'skill' ? usedIn(active.name).some(project => project.slug === slug) : false
  const skillOn = (name: string) => active?.kind === 'skill' ? active.name === name
    : active?.kind === 'project' ? projects.find(project => project.slug === active.slug)!.tech.includes(name) : false

  let readout = 'Point at or select a skill to see which projects use it.'
  if (active?.kind === 'skill') readout = `${active.name}: used in ${listJoin(usedIn(active.name).map(project => project.title))}.`
  if (active?.kind === 'project') {
    const project = projects.find(item => item.slug === active.slug)!
    readout = `${project.title} uses ${listJoin(project.tech)}.`
  }
  const clear = () => setHovered(null)

  return <div className="skill-map" data-active={active ? 'true' : undefined}>
    <ul className="skill-projects" aria-label="Projects">
      {projects.map(project => <li key={project.slug}>
        <ProjectLink to={`/projects/${project.slug}`} className={`skill-project${projectOn(project.slug) ? ' is-on' : ''}`}
          onPointerEnter={() => setHovered({ kind: 'project', slug: project.slug })} onPointerLeave={clear}
          onFocus={() => setHovered({ kind: 'project', slug: project.slug })} onBlur={clear}>
          <span className="skill-project-context">{project.context}</span>{project.title}
        </ProjectLink>
      </li>)}
    </ul>
    <p className="skill-readout" aria-live="polite">{readout}</p>
    <dl className="skill-list">{skills.map(skill => <div key={skill.group}><dt>{skill.group}</dt>
      <dd><ul className="skill-chips">{skill.items.map(item => {
        const on = skillOn(item)
        if (!usedIn(item).length) return <li key={item}><span className={`skill-chip${on ? ' is-on' : ''}`}>{item}</span></li>
        return <li key={item}><button type="button" className={`skill-chip is-linked${on ? ' is-on' : ''}`} aria-pressed={pinned === item}
          onClick={() => { const unpin = pinned === item; setPinned(unpin ? null : item); if (unpin) setHovered(null) }}
          onPointerEnter={event => event.pointerType === 'mouse' && setHovered({ kind: 'skill', name: item })} onPointerLeave={clear}
          onFocus={() => setHovered({ kind: 'skill', name: item })} onBlur={clear}>{item}</button></li>
      })}</ul></dd>
    </div>)}</dl>
  </div>
}
