import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Container } from '../../components/layout/Container'
import { ProjectLink } from '../../components/projects/ProjectLink'
import { projects } from '../../content/projects'
import { about, coursework, honors, portfolio } from '../../content/portfolio'
import { startPond } from './intro/pixelPond'
import { startPoints, type Points } from './intro/dataPoints'
import { SkillMap } from './SkillMap'
import { ProjectExplorer } from './ProjectExplorer'

/** The pixel pond with the dotted name floating on it. The koi keep clear of the name and the text. */
function useIntro(reduced: boolean) {
  const pond = useRef<HTMLCanvasElement>(null)
  const points = useRef<HTMLCanvasElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const pondCanvas = pond.current, pointsCanvas = points.current, text = copy.current
    if (!pondCanvas || !pointsCanvas || !text) return
    let name: Points | null = null
    const relative = (el: Element) => {
      const a = el.getBoundingClientRect(), b = pondCanvas.getBoundingClientRect()
      return { x: a.left - b.left, y: a.top - b.top, width: a.width, height: a.height }
    }
    // The name and the text count as one area, so the koi don't squeeze into the gap between them.
    const keepOut = () => {
      const boxes = [name?.bounds(), relative(text)].filter(box => !!box)
      const x0 = Math.min(...boxes.map(b => b.x)), y0 = Math.min(...boxes.map(b => b.y))
      const x1 = Math.max(...boxes.map(b => b.x + b.width)), y1 = Math.max(...boxes.map(b => b.y + b.height))
      return [{ x: x0, y: y0, width: x1 - x0, height: y1 - y0 }]
    }
    const water = startPond(pondCanvas, reduced, { pads: 'edges', avoid: keepOut })
    name = startPoints(pointsCanvas, reduced, water.surface)
    return () => { water.stop(); name?.stop() }
  }, [reduced])
  return { pond, points, copy }
}

export function Home() {
  const reduced = !!useReducedMotion()
  const [paused, setPaused] = useState(false)
  const intro = useIntro(reduced || paused)
  /** Sections rise into place once as they scroll into view; with reduced motion they are simply there. */
  const rise = () => reduced ? {} : {
    initial: { opacity: 1, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 },
    transition: { duration: .7, ease: [.22, 1, .36, 1] as const },
  }
  return <div className="home">
    <section id="overview" className="pond-hero" aria-labelledby="page-title">
      <canvas ref={intro.pond} className="pond-canvas" aria-hidden="true" />
      <canvas ref={intro.points} className="points-canvas" aria-hidden="true" />
      <h1 id="page-title" tabIndex={-1} className="sr-only">Eric Lu</h1>
      <button className="pond-motion-control" type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume animation' : 'Pause animation'}</button>
      <div ref={intro.copy} className="pond-copy">
        <p className="pond-pitch">{portfolio.pitch}</p>
        <p className="pond-detail">{portfolio.degree} · {portfolio.graduation}</p>
        <div className="pond-actions"><a className="pond-primary" href="#work">See my projects <span aria-hidden="true">↓</span></a><a href="#contact">Contact me</a></div>
      </div>
      {!reduced && <p className="pond-hint" aria-hidden="true">Move through the water. Click to feed the koi.</p>}
    </section>

    <Container>
      <section id="work" className="home-feature" aria-labelledby="work-title">
        <div className="feature-heading"><h2 id="work-title">Projects</h2><ProjectLink to="/projects">Browse all in the selector →</ProjectLink></div>
        <ProjectExplorer />
      </section>

      <motion.section id="about" className="home-block" aria-labelledby="about-title" {...rise()}>
        <h2 id="about-title">About</h2>
        <div><p className="about-text">{about.join(' ')}</p>
          <h3>Relevant coursework</h3>
          <ul className="plain-list">{coursework.courses.map(course => {
            const project = projects.find(item => item.course === course.code)
            return <li key={course.code}><span className="course-code">{course.code}</span> {course.title}{project && <> <ProjectLink className="course-project" to={`/projects/${project.slug}`}>capstone: {project.title} →</ProjectLink></>}</li>
          })}</ul>
        </div>
      </motion.section>

      <motion.section id="skills" className="home-block" aria-labelledby="skills-title" {...rise()}>
        <h2 id="skills-title">Skills</h2>
        <SkillMap />
      </motion.section>

      <motion.section id="honors" className="home-block home-block-small" aria-labelledby="honors-title" {...rise()}>
        <h2 id="honors-title">Honors and activities</h2>
        <ul className="plain-list honors-list">{honors.map(honor => <li key={honor.title}><span>{honor.title}{honor.detail && <>, <span className="muted">{honor.detail}</span></>}</span><span className="muted">{honor.date}</span></li>)}</ul>
      </motion.section>

      <motion.section id="contact" className="home-block" aria-labelledby="contact-title" {...rise()}>
        <h2 id="contact-title">Contact</h2>
        <div><p className="about-text">The best way to reach me is email.</p>
          <ul className="contact-links">
            <li><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></li>
            <li><a href={portfolio.github}>GitHub <span aria-hidden="true">↗</span></a></li>
            <li><a href={portfolio.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a></li>
            {portfolio.resume && <li><a href={portfolio.resume} download>Résumé (PDF)</a></li>}
          </ul>
        </div>
      </motion.section>
    </Container>
  </div>
}
