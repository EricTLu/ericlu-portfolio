import { assetUrl } from '../../content/assetUrl'
import type { CSSProperties } from 'react'
import type { Project } from '../../content/projects'

export function ProjectVisual({ project }: { project: Project }) {
  return <div className={`project-visual ${project.media.kind === 'image' ? 'project-visual-photo' : ''}`} style={{ viewTransitionName: `project-${project.slug}` } as CSSProperties}>
    {project.media.kind === 'image'
      ? <img src={assetUrl(project.media.src)} alt={project.media.alt} width={1440} height={1000} />
      : <><span className="project-visual-word" aria-hidden="true">{project.slug === 'drawing-by-drew' ? 'D / D' : 'C'}</span>
        <span className="project-visual-caption">{project.media.caption}</span></>}
  </div>
}
