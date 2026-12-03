import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'

export function App() {
  const location = useLocation()
  const previous = useRef(location.pathname)
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('main h1')
    document.title = `${(heading?.getAttribute('aria-label') || heading?.textContent?.trim()) || 'Portfolio'} — Eric Lu`
    if (previous.current !== location.pathname) heading?.focus({ preventScroll: true })
    previous.current = location.pathname
  }, [location.key])
  return <div className={location.pathname === '/projects/drawing-by-drew' ? 'world-drew' : undefined}><AppShell><Outlet /><ScrollRestoration /></AppShell></div>
}
