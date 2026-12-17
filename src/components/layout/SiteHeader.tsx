import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navigation, portfolio } from '../../content/portfolio'
import { Container } from './Container'
import { ThemeControl } from '../ui/ThemeControl'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const desktop = matchMedia('(min-width: 48rem)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <Container className="header-inner">
      <Link to="/" className="wordmark" aria-label={`${portfolio.name} — overview`}>Eric Lu<span aria-hidden="true">.</span></Link>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open}
        aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d={open ? 'M6 6l12 12M6 18 18 6' : 'M4 8h16M4 16h16'} />
        </svg>
      </button>
      <div id="site-navigation" className="navigation-panel" data-open={open}>
        <nav aria-label="Main navigation"><ul>{navigation.map(item => <li key={item.href}>
          {item.href.includes('#') ? <Link to={item.href} onClick={() => setOpen(false)}>{item.label}</Link> : <NavLink to={item.href} onClick={() => setOpen(false)}>{item.label}</NavLink>}
        </li>)}</ul></nav>
        <ThemeControl />
      </div>
    </Container>
  </header>
}
