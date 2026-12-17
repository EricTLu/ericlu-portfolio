import { assetUrl } from '../../content/assetUrl'
import type { CSSProperties } from 'react'
import type { Project } from '../../content/projects'

/** A project's cover: its real screenshot, or a typographic cover when no screenshot exists yet. */
export function ProjectVisual({ project, eager = false }: { project: Project; eager?: boolean }) {
  const style = { viewTransitionName: `project-${project.slug}` } as CSSProperties
  if (project.cover) return <div className="project-visual project-visual-photo" style={style}>
    <img src={assetUrl(project.cover.src)} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </div>
  return <div className="project-visual project-visual-type" style={style} aria-hidden="true">
    <span className="project-visual-word">{project.coverMark}</span>
    <span className="project-visual-caption">{project.tech.slice(0, 3).join(' · ')}</span>
  </div>
}
