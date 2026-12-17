import { assetUrl } from '../content/assetUrl'
import { useParams, Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { ProjectVisual } from '../components/projects/ProjectVisual'
import { ProjectLink } from '../components/projects/ProjectLink'
import { projectBySlug, projects } from '../content/projects'

export function NotFound() {
  return <Container className="route-placeholder"><h1 tabIndex={-1}>Page not found.</h1><p>This address does not match a page on this site.</p><Link to="/projects">Browse projects →</Link></Container>
}

export function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projectBySlug(slug)
  if (!project) return <NotFound />
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <Container className="case-page">
    <ProjectLink className="case-back" to={`/projects?project=${project.slug}`}>← All projects</ProjectLink>
    <header className="case-heading">
      <p className="project-status">{project.context} · {project.period}</p>
      <h1 tabIndex={-1}>{project.title}</h1>
      <p>{project.summary}</p>
    </header>
    <ProjectVisual project={project} eager />
    {project.credit && <p className="capture-note">{project.credit}</p>}

    <div className="case-body">
      <aside className="case-meta" aria-label="Project details">
        <h2>Tech</h2>
        <ul className="case-tech">{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
        <h2>Links</h2>
        {project.links.length
          ? <ul className="case-links">{project.links.map(link => <li key={link.href}><a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a></li>)}</ul>
          : <p>{project.linkNote}</p>}
      </aside>
      <div className="case-sections">
        <section><h2>The problem</h2><p>{project.problem}</p></section>
        {project.role && <section><h2>My role</h2><p>{project.role}</p></section>}
        <section><h2>What I did</h2><ul className="case-list">{project.did.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section><h2>Design decisions</h2>{project.decisions.map(decision => <div className="case-decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.body}</p></div>)}</section>
        <section><h2>Result</h2><p>{project.result}</p></section>
      </div>
    </div>

    {project.gallery.length > 0 && <section className="case-gallery" aria-labelledby="screens-title">
      <header><h2 id="screens-title">Screens</h2>{project.credit && <p>{project.credit}</p>}</header>
      <div className="case-gallery-layout">{project.gallery.map(shot => <figure key={shot.src} className={`case-shot case-shot-${shot.format ?? 'wide'}`}>
        <a href={assetUrl(shot.src)} target="_blank" rel="noreferrer" aria-label={`Open full screenshot in a new tab: ${shot.caption}`}><img src={assetUrl(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" /></a>
        <figcaption>{shot.caption}</figcaption>
      </figure>)}</div>
    </section>}

    <nav className="case-next" aria-label="More projects">
      <ProjectLink className="case-back" to={`/projects?project=${project.slug}`}>← All projects</ProjectLink>
      {next !== project && <ProjectLink className="case-next-link" to={`/projects/${next.slug}`}><span>Next project</span>{next.title} →</ProjectLink>}
    </nav>
  </Container>
}
