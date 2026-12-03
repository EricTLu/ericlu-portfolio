import { assetUrl } from '../content/assetUrl'
import { useParams, Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { ProjectVisual } from '../components/projects/ProjectVisual'
import { ProjectLink } from '../components/projects/ProjectLink'
import { projects } from '../content/projects'

export function NotFound() {
  return <Container className="route-placeholder"><h1 tabIndex={-1}>Page not found.</h1><p>This address does not match a published page.</p><Link to="/projects">Browse projects →</Link></Container>
}
export function PendingPage({ title }: { title: string }) {
  return <Container className="route-placeholder"><h1 tabIndex={-1}>{title}</h1><p>This page is in preparation.</p><Link to="/projects">Browse projects →</Link></Container>
}
export function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound />
  return <Container className="case-page">
    <ProjectLink className="case-back" to="/projects">← All projects</ProjectLink>
    <header className="case-heading"><h1 tabIndex={-1}>{project.title}</h1><span className="project-status">{project.subtitle ?? project.status}</span><p>{project.summary}</p></header>
    <ProjectVisual project={project} />
    {project.gallery && <p className="capture-note">Real website captures · October 29, 2026 · Artwork and photography displayed on The Drew Gallery.</p>}
    <div className="case-body"><aside className="case-meta"><h2>Technologies</h2>
      <p>{project.technologies.length ? project.technologies.join(' · ') : 'To be verified.'}</p>
      <h2>Project links</h2>{project.links.length ? project.links.map(link => <a key={link.href} href={link.href}>{link.label} ↗</a>) : <p>No verified repository or demo link yet.</p>}
    </aside><div className="case-sections">{(project.gallery ? project.sections.slice(0, 1) : project.sections).map(section => <section key={section.title}>
      <h2>{section.title}</h2><p className={section.content ? '' : 'content-pending'}>{section.content ?? 'Details pending — this section will be completed with verified project information.'}</p>
    </section>)}<section hidden={!!project.gallery}><h2>Screenshots & demos</h2><p className="content-pending">{project.status === 'Concept stage' ? 'No playable build or screenshots exist for this concept yet.' : 'Screenshots and demos will be added once supplied and verified.'}</p></section></div></div>
    {project.gallery && <section className="case-gallery" aria-labelledby="screens-title">
      <header><h2 id="screens-title">The work takes the foreground.</h2><p>A warm paper palette, expressive serif typography, and image-led navigation give the live site its own character.</p></header>
      <div className="case-gallery-layout">{project.gallery.map(shot => <figure key={shot.src} className={`case-shot case-shot-${shot.format}`}>
        <a href={assetUrl(shot.src)} target="_blank" rel="noreferrer" aria-label={`Open full screenshot in a new tab: ${shot.caption}`}><img src={assetUrl(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" /></a>
        <figcaption>{shot.caption}</figcaption>
      </figure>)}</div>
    </section>}
    {project.gallery && <div className="case-body case-engineering"><aside className="case-meta"><h2>Under the surface</h2><p>Implementation details verified from the public source.</p></aside><div className="case-sections">{project.sections.slice(1).map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.content}</p></section>)}</div></div>}
    <ProjectLink className="case-back" to="/projects">← Back to projects</ProjectLink>
  </Container>
}
