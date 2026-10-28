import { AppShell } from '../components/layout/AppShell'
import { Section } from '../components/layout/Section'
import { TextLink } from '../components/ui/TextLink'
import { portfolio } from '../content/portfolio'

// A foundation specimen, not the finished Home section.
export function App() {
  return <AppShell>
    <Section id="overview" labelledBy="page-title" className="identity">
      <h1 id="page-title">Eric Lu<span aria-hidden="true">.</span></h1>
      <div className="identity-details">
        <p className="identity-intro">{portfolio.field} student<br />at {portfolio.university}.</p>
        <div className="identity-aside">
          <p className="text-secondary">Interested in software engineering<br className="desktop-break" /> and software development.</p>
          <TextLink href={portfolio.github}>Explore my GitHub</TextLink>
        </div>
      </div>
    </Section>
  </AppShell>
}
