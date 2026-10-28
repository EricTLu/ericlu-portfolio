import type { PropsWithChildren } from 'react'
import { Container } from './Container'
import { SiteHeader } from './SiteHeader'
export function AppShell({ children }: PropsWithChildren) {
  return <div className="app-shell">
    <a href="#main" className="skip-link">Skip to content</a>
    <SiteHeader />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer><Container className="footer-inner"><p>Eric Lu</p><p>Portfolio in progress</p></Container></footer>
  </div>
}
