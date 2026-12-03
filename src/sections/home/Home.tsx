import { assetUrl } from '../../content/assetUrl'
import { motion, useReducedMotion, useScroll, useTransform, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Container } from '../../components/layout/Container'
import { ProjectLink } from '../../components/projects/ProjectLink'
import { ProjectVisual } from '../../components/projects/ProjectVisual'
import { projects } from '../../content/projects'

export function Home() {
  const reduced = useReducedMotion()
  const target = useRef<HTMLElement>(null)
  const inView = useInView(target)
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 24])
  const reveal = { duration: reduced ? 0 : .85, ease: [.22, 1, .36, 1] as const }
  return <div className="home" data-art-moving={!reduced && inView && visible}>
    <section ref={target} id="overview" className="fortune-hero" aria-labelledby="page-title"><Container className="fortune-layout">
      <div className="fortune-copy"><motion.h1 id="page-title" tabIndex={-1} initial={{ y: reduced ? 0 : 12 }} animate={{ y: 0 }} transition={reveal}>Eric Lu<span aria-hidden="true">.</span></motion.h1>
        <motion.div initial={{ y: reduced ? 0 : 12 }} animate={{ y: 0 }} transition={reveal}>
          <p className="fortune-intro">Computer Science student<br />at Stony Brook University.</p><p className="fortune-detail">Interested in software engineering and interactive development.</p>
          <div className="fortune-actions"><ProjectLink to="/projects" className="fortune-primary">Explore My Work <span aria-hidden="true">→</span></ProjectLink></div>
        </motion.div>
      </div>
      <motion.figure className="fortune-art" style={{ y }} initial={{ opacity: 1, scale: reduced ? 1 : .94 }} animate={{ scale: 1 }} transition={{ ...reveal, duration: reduced ? 0 : 1.2 }} onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--foil-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`)
      }}>
        <div className="fortune-orbit" aria-hidden="true" /><img src={assetUrl('/art/koi-paper.png')} alt="Two red and antique-gold paper koi circling one another, inspired by layered Chinese red envelopes." width="1536" height="1024" fetchPriority="high" />
        
      </motion.figure>
    </Container></section>
    <Container><motion.section className="home-feature" initial={{ opacity: reduced ? 1 : .5, y: reduced ? 0 : 55 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={reveal}>
      <div className="feature-heading"><h2>Selected work.</h2><ProjectLink to="/projects">All projects ↗</ProjectLink></div>
      <ProjectLink to="/projects/drawing-by-drew" className="home-project"><ProjectVisual project={projects[0]} /><div className="home-project-caption"><h3>The Drew Gallery</h3><p>An artist’s work.<br />A digital home.</p><span>Explore case study ↗</span></div></ProjectLink>
    </motion.section>
    <motion.section className="home-next" initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={reveal}><h2>Pokémon Platinum —<br />C Programming Study</h2><div><p className="concept-status">Concept stage · C</p><p>A planned, unofficial, noncommercial fan programming study inspired by Pokémon Platinum. No playable build is available. Pokémon belongs to its respective owners.</p><ProjectLink to="/projects/monster-catching-rpg" className="home-link">View the concept ↗</ProjectLink></div></motion.section></Container>
  </div>
}
