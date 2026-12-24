import { Link } from 'react-router-dom'
import type { PropsWithChildren } from 'react'
import { Container } from './Container'
import { SiteHeader } from './SiteHeader'
import { portfolio } from '../../content/portfolio'
export function AppShell({ children }: PropsWithChildren) {
  return <div className="app-shell">
    <a href="#main" className="skip-link">Skip to content</a>
    <SiteHeader />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer><Container className="footer-inner"><p>© 2026 Eric Lu</p><p><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></p><nav className="footer-policies" aria-label="Site information"><Link to="/privacy">Privacy</Link><Link to="/accessibility">Accessibility</Link><Link to="/terms">Site terms</Link></nav></Container></footer>
  </div>
}
