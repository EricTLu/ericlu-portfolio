import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from '../app/theme/ThemeProvider'
import { ThemeControl } from '../components/ui/ThemeControl'
import { SiteHeader } from '../components/layout/SiteHeader'
import { MemoryRouter, createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../app/routes'
import { DARK_QUERY, THEME_KEY } from '../app/theme/theme'
import { setMedia } from './setup'

const renderThemes = () => {
  const result = render(<ThemeProvider><ThemeControl /></ThemeProvider>)
  fireEvent.click(screen.getByRole('button', { name: /Color theme:/ }))
  return result
}
describe('theme behavior', () => {
  it('starts in light mode on a first visit even with a dark OS theme', () => {
    setMedia(DARK_QUERY, true)
    renderThemes()
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true')
  })
  it('follows OS changes in system mode', () => {
    localStorage.setItem(THEME_KEY, 'system')
    renderThemes()
    expect(document.documentElement.dataset.theme).toBe('light')
    act(() => setMedia(DARK_QUERY, true))
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
  it('persists an explicit choice and ignores OS changes until system is selected', async () => {
    const user = userEvent.setup()
    renderThemes()
    await user.click(screen.getByRole('button', { name: 'Dark' }))
    expect(localStorage.getItem(THEME_KEY)).toBe('dark')
    act(() => setMedia(DARK_QUERY, false))
    expect(document.documentElement.dataset.theme).toBe('dark')
    await user.click(screen.getByRole('button', { name: /Color theme:/ }))
    await user.click(screen.getByRole('button', { name: 'System' }))
    await user.click(screen.getByRole('button', { name: /Color theme:/ }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'System' })).toHaveAttribute('aria-pressed', 'true')
  })
  it('keeps choices available when Safari blurs a button without focusing the next one', () => {
    renderThemes()
    fireEvent.blur(screen.getByRole('button', { name: /Color theme:/ }), { relatedTarget: null })
    fireEvent.click(screen.getByRole('button', { name: 'Light' }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })
  it('restores a saved preference', () => {
    localStorage.setItem(THEME_KEY, 'dark')
    renderThemes()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
  it('falls back to light for an invalid saved preference', () => {
    localStorage.setItem(THEME_KEY, 'invalid')
    setMedia(DARK_QUERY, true)
    renderThemes()
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true')
  })
  it('works when storage reads and writes throw', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    renderThemes()
    await userEvent.setup().click(screen.getByRole('button', { name: 'Dark' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
  it('responds to another tab and to storage being cleared', () => {
    renderThemes()
    act(() => window.dispatchEvent(new StorageEvent('storage', { key: THEME_KEY, newValue: 'dark' })))
    expect(document.documentElement.dataset.theme).toBe('dark')
    act(() => window.dispatchEvent(new StorageEvent('storage', { key: null })))
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
describe('navigation', () => {
  it('closes with Escape and returns focus to its trigger', async () => {
    render(<MemoryRouter><ThemeProvider><SiteHeader /></ThemeProvider></MemoryRouter>)
    const user = userEvent.setup()
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })
  it('closes after selecting a destination and when crossing the desktop breakpoint', async () => {
    render(<MemoryRouter><ThemeProvider><SiteHeader /></ThemeProvider></MemoryRouter>)
    const user = userEvent.setup()
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    fireEvent.click(screen.getByRole('link', { name: /^Projects$/ }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    act(() => setMedia('(min-width: 48rem)', true))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
  it('has valid in-page targets and displays only confirmed personal details', () => {
    render(<ThemeProvider><RouterProvider router={createMemoryRouter(routes)} /></ThemeProvider>)
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(document.getElementById(link.hash.slice(1))).not.toBeNull()
    }
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Eric Lu')
    expect(screen.getByText(/maps and linked visualizations/)).toBeInTheDocument()
    expect(screen.queryByRole('slider')).not.toBeInTheDocument()
  })
  it('offers a keyboard-operable animation pause control with reduced motion enabled', async () => {
    setMedia('(prefers-reduced-motion: reduce)', true)
    render(<ThemeProvider><RouterProvider router={createMemoryRouter(routes)} /></ThemeProvider>)
    const pause = screen.getByRole('button', { name: 'Pause animation' })
    pause.focus()
    await userEvent.setup().keyboard(' ')
    expect(screen.getByRole('button', { name: 'Resume animation' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Eric Lu')
  })

})
