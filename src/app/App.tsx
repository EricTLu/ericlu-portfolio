import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'

export function App() {
  const location = useLocation()
  const previous = useRef(location.pathname)
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('main h1')
    const name = heading?.textContent?.trim().replace(/\.$/, '')
    document.title = !name || location.pathname === '/' ? 'Eric Lu — Portfolio' : `${name} — Eric Lu`
    const section = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
    if (section) {
      // Hash links (About, Contact) land on their section and move focus there for keyboard users.
      section.setAttribute('tabindex', '-1')
      section.scrollIntoView({ block: 'start' })
      section.focus({ preventScroll: true })
    } else if (previous.current !== location.pathname) heading?.focus({ preventScroll: true })
    previous.current = location.pathname
  }, [location.key])
  return <AppShell><Outlet /><ScrollRestoration /></AppShell>
}
